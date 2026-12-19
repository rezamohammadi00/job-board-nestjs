import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import slugify from 'slugify';
import { Tag } from './entities/tag.entity.js';
import { CreateTagDto } from './dto/create-tag.dto.js';
import { UpdateTagDto } from './dto/update-tag.dto.js';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag)
    private readonly tagsRepository: Repository<Tag>,
  ) {}

  async create(dto: CreateTagDto) {
    const slug = this.toSlug(dto.name);

    const existing = await this.tagsRepository.findOne({
      where: [{ slug }],
    });
    if (existing) {
      throw new ConflictException();
    }

    return this.tagsRepository.save(
      this.tagsRepository.create({ name: dto.name, slug }),
    );
  }

  findAll() {
    return this.tagsRepository.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string) {
    const tag = await this.tagsRepository.findOneBy({ id });
    if (!tag) throw new NotFoundException();
    return tag;
  }

  async update(id: string, updateTagDto: UpdateTagDto) {
    const tag = await this.tagsRepository.preload({
      id,
      ...updateTagDto,
      slug: this.toSlug(updateTagDto.name),
    });
    if (!tag) throw new NotFoundException();
    return this.tagsRepository.save(tag);
  }

  async remove(id: string) {
    const { affected } = await this.tagsRepository.delete(id);
    if (!affected) {
      throw new NotFoundException();
    }
  }

  private toSlug(name: string = '') {
    return slugify(name, { lower: true, strict: true, trim: true });
  }
}

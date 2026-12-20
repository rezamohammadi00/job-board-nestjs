import { Controller, Get } from '@nestjs/common';
import { Public } from '../../common/decorator/public.decorator.js';
import { TagsService } from './tags.service.js';
@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Get()
  @Public()
  async findAll(): Promise<{ tags: string[] }> {
    const tags = await this.tagsService.findAll();
    return {
      tags: tags.map((i) => i.name),
    };
  }
}

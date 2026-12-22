import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Role } from '../../../common/type/role.type.js';
import { Job } from '../../jobs/entities/job.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  //✉️: here it makes sense set a default value(''). why? the frontend should not check null or string.
  //✉️: A default of '' is reasonable when "empty" and "unknown" mean the same thing
  //✉️: You can add a unique constraint, but only one row can have ''. With DEFAULT '', the second user who doesn't provide a value gets a duplicate error.
  @Column({ default: '' })
  image: string;

  @Column({ type: 'enum', enum: Role, default: Role.USER })
  role: Role;

  @Column({ type: 'varchar', nullable: true, select: false })
  @Exclude()
  refreshTokenHash: string | null;

  // 1. Never selected from DB by default
  @Column({ select: false })
  // 2. Hidden during serialization even if it gets selected/loaded
  @Exclude()
  passwordHash: string;

  @OneToMany(() => Job, (job) => job.user)
  jobs: Job[];
}

//when the passwordHash is showing?

//1) QueryBuilder + addSelect() :
// const user = await this.userRepository
//   .createQueryBuilder('user')
//   .addSelect('user.passwordHash')
//   .where('user.email = :email', { email })
//   .getOne();

//2 findOne() + select.passwordHash: true :
//  const user = await this.userRepository.findOne({
//     where: { email },
//     select: {
//       id: true,
//       email: true,
//       role: true,
//       passwordHash: true,
//     },
//   });

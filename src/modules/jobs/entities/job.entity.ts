import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';
import { User } from '../../users/entities/user.entity.js';
import { JobType } from '../types/job-type.enum.js';

@Entity('jobs')
export class Job {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  //✉️: TypeORM columns are NOT NULL by default,
  @Column()
  title: string;

  @Column()
  company: string;

  @Column()
  location: string;

  @Column({ type: 'enum', enum: JobType })
  type: JobType;

  @Column()
  salary: number;
  // @Column({ type: 'decimal', precision: 10, scale: 2 })
  // ---

  @Column()
  description: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column()
  userId: string;
  //✉️: if @ManyToOne(() => User, (user) => user.jobs, {...,nullable: true,...}):
  // @Column({ nullable: true })
  // userId: string | null; ⚠️:check at the db type of userId be right in this case uuid.

  @ManyToOne(() => User, (user) => user.jobs, {
    onDelete: 'CASCADE', //✉️: "RESTRICT"	(Default) Prevents deleting the User if related Photo records exist.
    nullable: false, //✉️: true	(Default)
  })
  user: User;
  //✉️: if @ManyToOne(() => User, (user) => user.jobs, {...,nullable: true,...}):
  // user: User | null;
}

import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('jobs')
export class Job {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  //✉️: TypeORM columns are NOT NULL by default,
  @Column()
  title: string;

  @Column()
  description: string;

  @Column()
  company: string;
}

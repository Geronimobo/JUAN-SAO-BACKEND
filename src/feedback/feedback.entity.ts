import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('feedback')
export class Feedback {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ type: 'text' }) message!: string;
  @CreateDateColumn({ type: 'timestamptz' }) createdAt!: Date;
}

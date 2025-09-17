import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('victims')
export class Victim {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column() name!: string;
  @Column() skills!: string;
  @Column({ type: 'varchar' }) status!: 'CAPTURED' | 'TRANSFORMING' | 'RELEASED';
  @Column({ type: 'timestamptz', nullable: true }) lastSeen!: Date | null;
  @CreateDateColumn({ type: 'timestamptz' }) createdAt!: Date;
  @ManyToOne(() => User, { eager: true }) capturedBy!: User;
}

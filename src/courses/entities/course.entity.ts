import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class Course {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ nullable: false, unique: true, type: 'varchar', length: 200 })
    title!: string;

    @Column({ nullable: true })
    description!: string;

    @CreateDateColumn({ type: 'timestamp' }) // timestamp: fecha y hora de creación
    createdAt?: Date;
}

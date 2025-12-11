import 'reflect-metadata';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tbl_url')
export class Url {

    @PrimaryGeneratedColumn('increment', { name: 'id', type: 'bigint', unsigned: true })
    id: number;

    @Column({ name: 'short_code', type: 'varchar', length: 10, unique: true })
    shortCode: string;

    @Column({ name: 'long_url', type: 'text' })
    longUrl: string;

    @Column({ name: 'custom_alias', type: 'varchar', length: 50, unique: true, nullable: true })
    customAlias?: string | null;

    @Column({ name: 'clicks', type: 'bigint', default: 0 })
    clicks: number;

    @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
    expiresAt?: Date;

    @Column({ name: 'is_active', type: 'boolean', default: true })
    isActive: boolean;

    @Column({ name: 'last_accessed_at', type: 'timestamp', nullable: true })
    lastAccessedAt?: Date;
}
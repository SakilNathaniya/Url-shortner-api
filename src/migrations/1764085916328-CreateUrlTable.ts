import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateUrlTable1764085916328 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tableExist = await queryRunner.hasTable('tbl_url');
        if (tableExist) return;

        await queryRunner.createTable(
            new Table({
                name: 'tbl_url',
                columns: [
                    {
                        name: 'id',
                        type: 'bigint',
                        unsigned: true,
                        isPrimary: true,
                        isNullable: false,
                        isGenerated: true,
                        generationStrategy: 'increment',
                    },
                    {
                        name: 'short_code',
                        type: 'varchar',
                        length: '15',
                        isNullable: false,
                        isUnique: true,
                    },
                    {
                        name: 'long_url',
                        type: 'text',
                        isNullable: false,
                    },
                    {
                        name: 'custom_alias',
                        type: 'varchar',
                        length: '50',
                        isUnique: true,
                        isNullable: true,
                    },
                    {
                        name: 'clicks',
                        type: 'bigint',
                        default: 0,
                        isNullable: false,
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                    },
                    {
                        name: 'expires_at',
                        type: 'timestamp',
                        isNullable: true,
                    },
                    {
                        name: 'is_active',
                        type: 'boolean',
                        default: true,
                    },
                    {
                        name: 'last_accessed_at',
                        type: 'timestamp',
                        isNullable: true,
                    },
                ],
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('tbl_url', true);
    }
}
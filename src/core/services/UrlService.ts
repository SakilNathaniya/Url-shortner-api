import { Service } from 'typedi';
import { UrlRepository } from '../repositories/UrlRepository';
import { Url } from '../models/Url';
import { FindOneOptions } from 'typeorm';

@Service()
export class UrlService {

    constructor(
        private UrlRepository: UrlRepository,
    ) {
    }

    // create Url
    public async create(Url: Url): Promise<any> {
        return this.UrlRepository.repository.save(Url);
    }

    // find Condition
    public async findOne(options: FindOneOptions<Url>): Promise<Url | null> {
        return await this.UrlRepository.repository.findOne(options);
    }

    // update Url
    public update(id: number, Url: Url): Promise<any> {
        Url.id = id;
        return this.UrlRepository.repository.save(Url);
    }

    // Url List
    public async list(limit: number, offset: number, select: any = [], relations: any = [], whereConditions: any = [], count: number | boolean): Promise<Url[] | any> {
        const condition: any = {};
        condition.where = {};

        if (select && select.length > 0) {
            condition.select = select;
        }

        if (relations && relations.length > 0) {
            condition.relations = relations;
        }

        if (whereConditions && whereConditions.length > 0) {
            whereConditions.forEach((item: any) => {
                condition.where[item.name] = item.value;
            });
        }

        condition.order = {
            createdDate: 'DESC',
        };

        if (limit && limit > 0) {
            condition.take = limit;
            condition.skip = offset;
        }
        if (count) {
            return this.UrlRepository.repository.count(condition);
        } else {
            return this.UrlRepository.repository.find(condition);
        }
    }

    // delete Url
    public async delete(id: number): Promise<any> {
        await this.UrlRepository.repository.delete(id);
        return 1;
    }

    public find(Url: any): Promise<Url[]> {
        return this.UrlRepository.repository.find(Url);
    }
}

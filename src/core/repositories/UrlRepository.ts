import { Repository } from 'typeorm';
import { Url } from '../models/Url';
import { Service } from 'typedi';
import { AppDataSource } from '../../config/postgres';
@Service()
export class UrlRepository {
    public repository: Repository<Url>;
    constructor() {
        this.repository = AppDataSource.getRepository(Url);
    }
}
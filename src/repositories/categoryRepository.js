import {BaseRepository} from './BaseRepository';

export class CategoryRepository extends BaseRepository {
    constructor() {
        super('category');
    }

    get defaultIncludes() {
        return {};
    }
}
import {BaseRepository} from './BaseRepository';

export class AddressRepository extends BaseRepository {
    constructor() {
        super('address');
    }

    get defaultIncludes() {
        return {};
    }
}
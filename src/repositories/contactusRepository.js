import {BaseRepository} from './BaseRepository';

export class ContactUsRepository extends BaseRepository {
    constructor() {
        super('contactUs');
    }

    get defaultIncludes() {
        return {};
    }
}
import {BaseRepository} from './BaseRepository';

export class CategoryRepository extends BaseRepository {
    constructor() {
        super('category');
    }

    get defaultIncludes() {
        return {};
    }

    async findById(id) {
        return this.prisma.category.findUnique({
            where: {id},
            include: this.defaultIncludes,
        });
    }

    async findByPhoneNumber(phoneNumber) {
        return this.prisma.category.findUnique({
            where: {phoneNumber},
            include: this.defaultIncludes,
        });
    }
}
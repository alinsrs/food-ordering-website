import {BaseRepository} from './BaseRepository';

export class UserRepository extends BaseRepository {
    constructor() {
        super('user');
    }

    get defaultIncludes() {
        return {};
    }

    async findById(id) {
        return await this.prisma.user.findUnique({
            where: {id},
            include: this.defaultIncludes,
        });
    }

    async findByPhoneNumber(phoneNumber) {
        return await this.prisma.user.findUnique({
            where: {phoneNumber},
            include: this.defaultIncludes,
        });
    }
}
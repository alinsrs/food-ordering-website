import {BaseRepository} from './BaseRepository';

export class UserRepository extends BaseRepository {
    constructor() {
        super('user');
    }

    get defaultIncludes() {
        return {
            restaurant: true,
            addresses: true
        };
    }

    async findByPhoneNumber(phoneNumber) {
        return await this.prisma.user.findUnique({
            where: {phoneNumber},
            include: this.defaultIncludes,
        });
    }

    async getById(userId) {
        return await this.prisma.user.findUnique({
            where: {id: userId},
            include: this.defaultIncludes,
        });
    }

}
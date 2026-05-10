import {BaseRepository} from './BaseRepository';

export class MenuRepository extends BaseRepository {
    constructor() {
        super('menu');
    }

    get defaultIncludes() {
        return {};
    }

    async getByUserIdAndMenuId(userId, menuId){
        return this.prisma.menu.findUnique({
            where: { id: menuId, userId },
            includes: this.defaultIncludes
        })
    }
}
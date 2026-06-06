import {BaseRepository} from './BaseRepository';

export class MenuRepository extends BaseRepository {
    constructor() {
        super('menu');
    }

    get defaultIncludes() {
        return {
            restaurant: true
        };
    }

    async getByUserIdAndMenuId(userId, menuId){
        return this.prisma.menu.findUnique({
            where: { id: menuId, userId },
            includes: this.defaultIncludes
        })
    }

    async findCountBySlug(slug) {
        return this.prisma.menu.count({
            where: {
                slug: {contains: slug.trim(), mode: 'insensitive'}
            }
        })
    }

    async findBySlug(slug) {
        return this.prisma.menu.findUnique({
            where: { slug },
            include: this.defaultIncludes
        })
    }


    async findById(id) {
        return this.prisma.menu.findUnique({ where: { id }, include: this.defaultIncludes });
    }
}
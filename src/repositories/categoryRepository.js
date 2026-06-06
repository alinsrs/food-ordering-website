import {BaseRepository} from './BaseRepository';

export class CategoryRepository extends BaseRepository {
    constructor() {
        super('category');
    }

    get defaultIncludes() {
        return {};
    }

    async findCountBySlug(slug) {
        return this.prisma.category.count({
            where: {
                slug: {contains: slug.trim(), mode: 'insensitive'}
            }
        })
    }

    async findBySlug(slug) {
        return this.prisma.category.findUnique({
            where: { slug },
            include: this.defaultIncludes
        })
    }
}
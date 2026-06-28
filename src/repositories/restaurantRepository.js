import {BaseRepository} from './BaseRepository';
import {UserRepository} from "@/repositories/userRepository";

export class RestaurantRepository extends BaseRepository {
    userRepository
    constructor() {
        super('restaurant');
        this.userRepository = new UserRepository();
    }

    get defaultIncludes() {
        return {
            address: true,
            images: true
        };
    }

    async createWithUser(data) {
        return this.transaction(async () => {
            const { userPhoneNumber, name, slug } = data;

            const user = await this.userRepository.create({
                phoneNumber: userPhoneNumber,
                role: 'SELLER',
            });

            return this.create({
                name,
                userId: user.id,
                slug
            });
        });

    }

    async findCountBySlug(slug) {
        return this.prisma.restaurant.count({
            where: {
                slug: {contains: slug.trim(), mode: 'insensitive'}
            }
        })
    }

    async findBySlug(slug) {
        return this.prisma.restaurant.findUnique({
            where: { slug },
            include: this.defaultIncludes
        })
    }

    async getById(id) {
        return this.prisma.restaurant.findUnique({
            where: { id: id },
            include: this.defaultIncludes
        })
    }

    async getByUserIdAndRestaurantId(userId, restaurantId) {
        return this.prisma.restaurant.findUnique({
            where: { id: restaurantId, userId },
            include: this.defaultIncludes
        })
    }


}
import {BaseRepository} from './BaseRepository';

export class FoodRepository extends BaseRepository {
    constructor() {
        super('food');
    }

    get defaultIncludes() {
        return {};
    }

    async getFoodsGroupedByCategory(menuId, search) {
        const foods = await this.findPaginated({
            where: {
                menuId,
                ...((search && search.trim() !== "") && {
                    name: { contains: search.trim(), mode: 'insensitive' }
                }),
            },
            include: {
                menu: true,
                category: true
            }
        });

        const groupedByCategory = foods.data.reduce((acc, food) => {
            const categoryId = food.categoryId;

            if (!acc[categoryId]) {
                acc[categoryId] = {
                    category: food.category,
                    foods: []
                };
            }

            acc[categoryId].foods.push(food);
            return acc;
        }, {});
        return Object.values(groupedByCategory);
    }

    async getByUserIdAndFoodId(userId, foodId) {
        return this.prisma.food.findUnique({
            where: { id: foodId, userId },
            includes: this.defaultIncludes
        })
    }
}
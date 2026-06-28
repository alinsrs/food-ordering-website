import {MediaService} from "@/services/mediaService";
import {FoodRepository} from "@/repositories/foodRepository";
import {MenuService} from "@/services/menuService";
import {manualSlugify} from "@/lib/helper/slugify";

export class FoodService {
    foodRepository
    mediaService
    menuService

    constructor(prismaClient) {
        this.foodRepository = new FoodRepository(prismaClient);
        this.mediaService = new MediaService()
        this.menuService = new MenuService()
    }


    async createFood(menuId ,data){
        let foodData = {...data}
        let foundMenu = await this.menuService.getMenuDetail(menuId)
        let baseSlug = manualSlugify(foodData.name);
        let counter = await this.foodRepository.findCountBySlug(baseSlug)
        counter++
        baseSlug = counter > 1 ? `${baseSlug}-${counter}` : baseSlug
        foodData.slug = baseSlug
        if(foundMenu){
            if(foodData.image){
                const arrayBuffer = await foodData.image.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);

                foodData.image = await this.mediaService.saveFile(buffer, foodData.image.name ,'restaurants/menus/foods/image');
            }
            foodData.menuId  = menuId
            foodData.userId = foundMenu.userId
            return this.foodRepository.create(foodData)
        }
        else {
            throw {
                status: 404,
                message: 'منو مورد نظر وجود ندارد.'
            }
        }
    }

    async getFoods(page,limit,search,menuId,sort,direction){
        return await this.foodRepository.findPaginated({
            ...(page && {page}),
            ...(limit && {limit}),
            ...(sort && {sort}),
            ...(direction && {direction}),
            where: {
                ...(menuId && {menuId}),
                ...((search && search.trim() !== "") && {title: {contains: search.trim(), mode: 'insensitive'}}),
            },
            include: {
                menu: true
            },
        })
    }

    async getActiveMenuFoods(page,limit,search,menuSlug,sort,direction){
        return await this.foodRepository.findPaginated({
            ...(page && {page}),
            ...(limit && {limit}),
            ...(sort && {sort}),
            ...(direction && {direction}),
            where: {
                menu : {
                    status: 'ENABLED',
                    ...(menuSlug && {slug: menuSlug}),
                },
                ...((search && search.trim() !== "") && {title: {contains: search.trim(), mode: 'insensitive'}}),
            },
            include: {
                menu: true
            },
        })
    }

    async getFoodsGroupedByCategory(search,menuId){
        return this.foodRepository.getFoodsGroupedByCategory(menuId, search);
    }

    async getFoodDetailBySlug(slug){
        let foodData = await this.foodRepository.findBySlug(slug)
        if(!foodData)
            throw {
                error: 'food not found',
                status: 404
            }
        return foodData
    }

    async getFoodDetail(id){
        let foodData = await this.foodRepository.findById(id)
        if(!foodData)
            throw {
                error: 'food not found',
                status: 404
            }
        return foodData
    }

    async updateFood(id,data){
        let foodData = {...data}
        if(foodData.image){
            const arrayBuffer = await foodData.image.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            foodData.image = await this.mediaService.saveFile(buffer, foodData.image.name ,'restaurants/menus/foods/image');
        }
        if(foodData.name) {
            let baseSlug = manualSlugify(foodData.name);
            let counter = await this.foodRepository.findCountBySlug(baseSlug)
            counter++
            baseSlug = counter > 1 ? `${baseSlug}-${counter}` : baseSlug
            foodData.slug = baseSlug
        }
        return this.foodRepository.update(id,foodData)
    }

    async deleteFood(id){
        const foundedFood = await this.getFoodDetail(id)
        if(foundedFood.status === 'DELETED')
            throw {
                error: 'Food already deleted.',
                status: 500
            }
        return this.foodRepository.update(id, {status: 'DELETED'})
    }

    async getFoodByUserIdAndFoodId(userId, foodId){
        return this.foodRepository.getByUserIdAndFoodId(userId,foodId)
    }

}

import {MediaService} from "@/services/mediaService";
import {RestaurantService} from "@/services/restaurantService";
import {MenuRepository} from "@/repositories/menuRepository";
import {manualSlugify} from "@/lib/helper/slugify";

export class MenuService {
    menuRepository
    mediaService
    restaurantService

    constructor(prismaClient) {
        this.menuRepository = new MenuRepository(prismaClient);
        this.mediaService = new MediaService()
        this.restaurantService = new RestaurantService()
    }

    async createMenu(restaurantId ,data){
        let menuData = {...data}
        let foundRestaurant = await this.restaurantService.getRestaurantDetail(restaurantId)
        let baseSlug = manualSlugify(menuData.name);
        let counter = await this.menuRepository.findCountBySlug(baseSlug)
        counter++
        baseSlug = counter > 1 ? `${baseSlug}-${counter}` : baseSlug
        menuData.slug = baseSlug
        if(foundRestaurant){
            if(menuData.image){
                const arrayBuffer = await menuData.image.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);

                menuData.image = await this.mediaService.saveFile(buffer, menuData.image.name ,'restaurants/menus/image');
            }
            menuData.restaurantId  = restaurantId
            menuData.status  = 'ENABLED'
            menuData.userId = foundRestaurant.userId
            return this.menuRepository.create(menuData)
        }
        else {
            throw {
                status: 404,
                message: 'رستوران مورد نظر وجود ندارد.'
            }
        }
    }

    async getMenus(page,limit,search,status,restaurantId,sort,direction){
        return await this.menuRepository.findPaginated({
            ...(page && {page}),
            ...(limit && {limit}),
            ...(sort && {sort}),
            ...(direction && {direction}),
            where: {
                ...(status && {status}),
                ...(restaurantId && {restaurantId}),
                ...((search && search.trim() !== "") && {title: {contains: search.trim(), mode: 'insensitive'}}),
            },
            include: {
                foods: true,
            },
        })
    }

    async getActiveRestaurantMenus(page,limit,search,status,restaurantSlug,sort,direction){
        return await this.menuRepository.findPaginated({
            ...(page && {page}),
            ...(limit && {limit}),
            ...(sort && {sort}),
            ...(direction && {direction}),
            where: {
                ...(status && {status}),
                restaurant: {
                    status: 'ENABLED',
                    slug: restaurantSlug
                },
                ...((search && search.trim() !== "") && {title: {contains: search.trim(), mode: 'insensitive'}}),
            },
            include: {
                foods: true,
            },
        })
    }

    async getMenuDetail(id){
        let menuData = await this.menuRepository.findById(id)
        if(!menuData)
            throw {
                error: 'Menu not found',
                status: 404
            }
        return menuData
    }

    async uiGetMenuDetail(id){
        let menuData = await this.menuRepository.findBySlug(id)
        if(!menuData)
            throw {
                error: 'Menu not found',
                status: 404
            }
        if(menuData.status !== 'ENABLED' || menuData.restaurant.status !== 'ENABLED')
            throw {
                error: "you don't have access to this menu",
                status: 403
            }
        return menuData
    }

    async updateMenu(id,data){
        let menuData = {...data}
        if(menuData.image){
            const arrayBuffer = await menuData.image.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            menuData.image = await this.mediaService.saveFile(buffer, menuData.image.name ,'restaurants/menus/image');
        }
        if(menuData.name){
            let baseSlug = manualSlugify(menuData.name);
            let counter = await this.menuRepository.findCountBySlug(baseSlug)
            counter++
            baseSlug = counter > 1 ? `${baseSlug}-${counter}` : baseSlug
            menuData.slug = baseSlug
        }
        return this.menuRepository.update(id,menuData)
    }

    async deleteMenu(id){
        const foundedMenu = await this.getMenuDetail(id)
        if(foundedMenu.status === 'DELETED')
            throw {
                error: 'Menu already deleted.',
                status: 500
            }
        return this.menuRepository.update(id, {status: 'DELETED'})
    }

    async getMenuByUserIdAndMenuId(userId, menuId){
        return this.menuRepository.getByUserIdAndMenuId(userId,menuId)
    }

}

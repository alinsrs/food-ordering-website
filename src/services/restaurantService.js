import {MediaService} from "@/services/mediaService";
import {RestaurantRepository} from "@/repositories/restaurantRepository";
import {UserService} from "@/services/userService";
import {manualSlugify} from "@/lib/helper/slugify";

export class RestaurantService {
    restaurantRepository
    userService
    mediaService

    constructor(prismaClient) {
        this.restaurantRepository = new RestaurantRepository(prismaClient);
        this.mediaService = new MediaService()
        this.userService = new UserService()
    }


    async createRestaurant(data) {
        let restaurantData = {...data}
        let foundUser = await this.userService.getUserByPhoneNumber(restaurantData.userPhoneNumber)
        let baseSlug = manualSlugify(restaurantData.name);
        let counter = await this.restaurantRepository.findCountBySlug(baseSlug)
        counter++
        baseSlug = counter > 1 ? `${baseSlug}-${counter}` : baseSlug
        restaurantData.slug = baseSlug
        if(foundUser){
            if(foundUser.role === 'USER'){
                this.userService.updateUser(foundUser.id,{role: 'SELLER'})
                delete restaurantData.userPhoneNumber
                restaurantData.userId = foundUser.id
                return this.restaurantRepository.create(restaurantData)
            }
            else {
                throw {
                    status: 400,
                    message: 'این کاربر امکان تبدیل به رستوران را ندارد.'
                }
            }

        }
        else {
            return await this.restaurantRepository.createWithUser(restaurantData)
        }
    }

    async getRestaurants(page,limit,search,status,sort,direction){
        return await this.restaurantRepository.findPaginated({
            ...(page && {page}),
            ...(limit && {limit}),
            ...(sort && {sort}),
            ...(direction && {direction}),
            where: {
                ...(status && {status}),
                ...((search && search.trim() !== "") && {title: {contains: search.trim(), mode: 'insensitive'}}),
            },
            include: {
                user: {
                    select: {
                        firstName: true,
                        lastName: true,
                        profileImage: true,
                        phoneNumber: true
                    }
                },
            },
        })
    }

    async getRestaurantDetail(id){
        let restaurantData = await this.restaurantRepository.findById(id)
        if(!restaurantData)
            throw {
                error: 'Restaurant not found',
                status: 404
            }
        return restaurantData
    }

    async uiGetRestaurantDetail(slug){
        let restaurantData = await this.restaurantRepository.findBySlug(slug)
        if(!restaurantData)
            throw {
                error: 'Restaurant not found',
                status: 404
            }
        if(restaurantData.status !== 'ENABLED')
            throw {
                error: "You don't have access to get this restaurant detail.",
                status: 403
            }
        return restaurantData
    }

    async updateRestaurant(id,data){
        let restaurantData = {...data}
        if(restaurantData.logo){
            const arrayBuffer = await restaurantData.logo.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            restaurantData.logo = await this.mediaService.saveFile(buffer, restaurantData.logo.name ,'restaurants/logo');
        }
        if(restaurantData.name) {
            let baseSlug = manualSlugify(restaurantData.name);
            let counter = await this.restaurantRepository.findCountBySlug(baseSlug)
            counter++
            baseSlug = counter > 1 ? `${baseSlug}-${counter}` : baseSlug
            restaurantData.slug = baseSlug
        }
        return this.restaurantRepository.update(id,restaurantData)
    }

    async deleteRestaurant(id){
        const foundedRestaurant = await this.getRestaurantDetail(id)
        if(foundedRestaurant.status === 'DELETED')
            throw {
                error: 'Restaurant already deleted.',
                status: 500
            }
        return this.restaurantRepository.update(id, {status: 'DELETED'})
    }

    async getRestaurantByUserIdAndRestaurantId(userId, restaurantId){
        return this.restaurantRepository.getByUserIdAndRestaurantId(userId,restaurantId)
    }

}

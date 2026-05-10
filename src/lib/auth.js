import {NextResponse} from 'next/server';
import {
    getUserAddressesFromToken,
    getUserIdFromToken,
    getUserRoleFromToken
} from "@/lib/tokenParser";
import {RestaurantService} from "@/services/restaurantService";
import {MenuService} from "@/services/menuService";
import {FoodService} from "@/services/foodService";

const restaurantService = new RestaurantService()
const menuService = new MenuService()
const foodService = new FoodService()

export function withAuth(
        handler,
        requireRoles,
        accessChecks
) {
    return async (
            request,
            context
    ) => {
        try {
               if(requireRoles.length){
                let onboardingUserRole = getUserRoleFromToken(request)
                if(!requireRoles.includes(onboardingUserRole)){
                    throw {
                        status: 403,
                        errorMessages: ['شما دسترسی لازم برای این کار را ندارید.']
                    }
                }
               }
            if(accessChecks){
                if(accessChecks.restaurant){
                    let userId = getUserIdFromToken(request)
                    let foundedRestaurant = restaurantService.getRestaurantByUserIdAndRestaurantId(userId, accessChecks.restaurant)
                    if(!foundedRestaurant)
                        throw {
                            status: 403,
                            errorMessages: ['شما به این رستوران دسترسی ندارید.']
                        }
                }
                if(accessChecks.menu){
                    let userId = getUserIdFromToken(request)
                    let foundedMenu = menuService.getMenuByUserIdAndMenuId(userId, accessChecks.menu)
                    if(!foundedMenu)
                        throw {
                            status: 403,
                            errorMessages: ['شما به این منو دسترسی ندارید.']
                        }
                }
                if(accessChecks.food){
                    let userId = getUserIdFromToken(request)
                    let foundedFood = foodService.getFoodByUserIdAndFoodId(userId, accessChecks.menu)
                    if(!foundedFood)
                        throw {
                            status: 403,
                            errorMessages: ['شما به این غذا دسترسی ندارید.']
                        }
                }
                if(accessChecks.address){
                    let onboardUserAddresses = getUserAddressesFromToken(request).map(item => item.id)
                    if(!onboardUserAddresses.includes(accessChecks.address)){
                        throw {
                            status: 403,
                            errorMessages: ['شما به این آدرس دسترسی ندارید.']
                        }
                    }
                }
            }

            const result = await handler(request,context);

            if (result instanceof NextResponse) {
                return result;
            }

        } catch (error) {
            if(!error.status)
                error.status = 500
            return NextResponse.json(error, {status: error.status});
        }
    };
}
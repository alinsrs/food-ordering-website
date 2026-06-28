import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {RestaurantService} from "@/services/restaurantService";
import {getUserRestaurantFromToken} from "@/lib/tokenParser";

const restaurantService = new RestaurantService()

export const GET = withAuth(async (request, _context) => {

            let restaurantId = getUserRestaurantFromToken(request).id
            let restaurantDetailResponse = await restaurantService.getRestaurantDetail(restaurantId)
            return NextResponse.json(
                    restaurantDetailResponse,
                    {status: 200}
            )
        }, ['SELLER']
);
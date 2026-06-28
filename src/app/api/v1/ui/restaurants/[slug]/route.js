import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {RestaurantService} from "@/services/restaurantService";

const restaurantService = new RestaurantService()

export const GET = withAuth(async (request, _context) => {
            const params = await _context.params

            let restaurantDetailResponse = await restaurantService.uiGetRestaurantDetail(params.slug)
            return NextResponse.json(
                    restaurantDetailResponse,
                    {status: 200}
            )
        },[]
);
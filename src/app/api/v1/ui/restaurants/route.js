import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {RestaurantService} from "@/services/restaurantService";

const restaurantService = new RestaurantService()

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const search = searchParams.get("search");
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;

    let restaurantsResponse = await restaurantService.getRestaurants(page, limit, search, 'ENABLED', sort, direction)
    return NextResponse.json(
            restaurantsResponse,
            {status: 200}
    )
},[]);
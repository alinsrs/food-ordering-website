import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {RestaurantService} from "@/services/restaurantService";
import {createRestaurantSchema} from "@/lib/validations/restaurant";

const restaurantService = new RestaurantService()

export const POST = withAuth(async (request, _context) => {
    const data = await request. json()

    const result = createRestaurantSchema.safeParse(data);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    let createRestaurantResponse = await restaurantService.createRestaurant(result.data)
    return NextResponse.json(
            createRestaurantResponse,
            {status: 201}
    )
}, ['ADMIN']);

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const search = searchParams.get("search");
    const status = searchParams.get("status");
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;

    let restaurantsResponse = await restaurantService.getRestaurants(page,limit,search,status,sort,direction)
    return NextResponse.json(
            restaurantsResponse,
            {status: 200}
    )
}, ['ADMIN']);
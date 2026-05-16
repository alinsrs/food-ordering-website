import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {RestaurantService} from "@/services/restaurantService";
import {sellerUpdateRestaurantSchema, updateRestaurantSchema} from "@/lib/validations/restaurant";

const restaurantService = new RestaurantService()

export const PUT = withAuth(async (request, _context) => {
    let reqBody = await request.formData()

    const data = {
        about: reqBody.get("about") || null,
        logo: reqBody.get("logo") || null,
        phoneNumber: reqBody.get("phoneNumber") || null,
    };

    const result = sellerUpdateRestaurantSchema.safeParse(data);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    Object.keys(result.data).forEach((key) => {result.data[key] == null ? delete result.data[key] : ''})
    const params = await _context.params

    let updateRestaurantResponse = await restaurantService.updateRestaurant(params.id ,result.data)
    return NextResponse.json(
            updateRestaurantResponse,
            {status: 200}
    )
}, ['SELLER'],
        async (request, context) => {
            const params = await context.params;
            return { restaurant: params.id };
        });

export const GET = withAuth(async (request, _context) => {
            const params = await _context.params

            let restaurantDetailResponse = await restaurantService.getRestaurantDetail(params.id)
            return NextResponse.json(
                    restaurantDetailResponse,
                    {status: 200}
            )
        }, ['SELLER'],
        async (request, context) => {
            const params = await context.params;
            return { restaurant: params.id };
        });
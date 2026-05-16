import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {RestaurantService} from "@/services/restaurantService";
import {updateRestaurantSchema} from "@/lib/validations/restaurant";

const restaurantService = new RestaurantService()

export const PUT = withAuth(async (request, _context) => {
    let reqBody = await request.formData()

    const data = {
        name: reqBody.get("name") || null,
        about: reqBody.get("about") || null,
        userId: reqBody.get("userId") || null,
        logo: reqBody.get("logo") || null,
        phoneNumber: reqBody.get("phoneNumber") || null,
        status: reqBody.get("status") || null,
    };

    const result = updateRestaurantSchema.safeParse(data);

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
}, ['ADMIN']);

export const DELETE = withAuth(async (request, _context) => {
    const params = await _context.params

    let deleteRestaurantResponse = await restaurantService.deleteRestaurant(params.id)
    return NextResponse.json(
            deleteRestaurantResponse,
            {status: 200}
    )
}, ['ADMIN']);

export const GET = withAuth(async (request, _context) => {
            const params = await _context.params

            let restaurantDetailResponse = await restaurantService.getRestaurantDetail(params.id)
            return NextResponse.json(
                    restaurantDetailResponse,
                    {status: 200}
            )
        }, ['ADMIN']
);
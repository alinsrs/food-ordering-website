import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {FoodService} from "@/services/foodService";
import {updateFoodSchema} from "@/lib/validations/food";

const foodService = new FoodService()

export const PUT = withAuth(async (request, _context) => {
    let reqBody = await request.formData()

    const data = {
        name: reqBody.get("name") || null,
        image: reqBody.get("image") || null,
        categoryId: reqBody.get("categoryId") || null,
        ingredients: reqBody.get("ingredients") || null,
        price: Number(reqBody.get("price")) || null,
        discountPercent: Number(reqBody.get("discountPercent")) || null,
        maxOrder: Number(reqBody.get("maxOrder")) || null,
        status: reqBody.get("status") || null,
        stock: Number(reqBody.get("stock")) || null,
    };

    const result =  updateFoodSchema.safeParse(data);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    Object.keys(result.data).forEach((key) => {result.data[key] == null ? delete result.data[key] : ''})
    const params = await _context.params

    let updateFoodResponse = await foodService.updateFood(params.foodId ,result.data)
    return NextResponse.json(
            updateFoodResponse,
            {status: 200}
    )
},  ['SELLER'],
        async (request, context) => {
            const params = await context.params;
            return { food: params.foodId };
        });

export const DELETE = withAuth(async (request, _context) => {
    const params = await _context.params

    let deleteFoodResponse = await foodService.deleteFood(params.foodId)
    return NextResponse.json(
            deleteFoodResponse,
            {status: 200}
    )
},  ['SELLER'],
        async (request, context) => {
            const params = await context.params;
            return { food: params.foodId };
        });
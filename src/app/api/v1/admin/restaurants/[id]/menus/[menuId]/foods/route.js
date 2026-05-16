import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {FoodService} from "@/services/foodService";
import {createFoodSchema} from "@/lib/validations/food";

const foodService = new FoodService()

export const POST = withAuth(async (request, _context) => {
    let reqBody = await request.formData()

    const data = {
        name: reqBody.get("name") || null,
        image: reqBody.get("image") || null,
        categoryId: reqBody.get("categoryId") || null,
        ingredients: reqBody.get("ingredients") || null,
        price: Number(reqBody.get("price")) || null,
        discountPercent: Number(reqBody.get("discountPercent")) || null,
        maxOrder: Number(reqBody.get("maxOrder")) || null,
        stock: Number(reqBody.get("stock")) || null,
    };

    const result = createFoodSchema.safeParse(data);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    const params = await _context.params
    let createFoodResponse = await foodService.createFood(params.menuId, result.data)
    return NextResponse.json(
            createFoodResponse,
            {status: 201}
    )
}, ['ADMIN']);

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const search = searchParams.get("search");
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;
    const params = await _context.params

    let foodsResponse = await foodService.getFoods(page,limit,search, params.menuId,sort,direction);
    return NextResponse.json(
            foodsResponse,
            {status: 200}
    )
}, ['ADMIN']);
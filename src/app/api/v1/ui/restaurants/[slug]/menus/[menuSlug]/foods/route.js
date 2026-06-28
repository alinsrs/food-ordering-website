import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {FoodService} from "@/services/foodService";

const foodService = new FoodService()

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const search = searchParams.get("search");
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;
    const params = await _context.params

    let foodsResponse = await foodService.getActiveMenuFoods(page,limit,search, params.menuSlug,sort,direction);
    return NextResponse.json(
            foodsResponse,
            {status: 200}
    )
}, []);
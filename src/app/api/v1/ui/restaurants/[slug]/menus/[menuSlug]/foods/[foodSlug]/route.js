import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {FoodService} from "@/services/foodService";

const foodService = new FoodService()

export const GET = withAuth(async (request, _context) => {
    const params = await _context.params

    let foodDetailResponse = await foodService.getFoodDetailBySlug(params.foodSlug)
    return NextResponse.json(
            foodDetailResponse,
            {status: 200}
    )
},[]);
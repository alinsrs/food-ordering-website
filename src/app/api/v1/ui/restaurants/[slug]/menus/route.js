import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {createMenuSchema} from "@/lib/validations/menu";
import {MenuService} from "@/services/menuService";

const menuService = new MenuService()

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;
    const params = await _context.params

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const search = searchParams.get("search");
    const restaurantSlug = searchParams.get("restaurantSlug") || params.slug || null;
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;

    let menusResponse = await menuService.getActiveRestaurantMenus(page,limit,search,'ENABLED',restaurantSlug,sort,direction)
    return NextResponse.json(
            menusResponse,
            {status: 200}
    )
}, []);
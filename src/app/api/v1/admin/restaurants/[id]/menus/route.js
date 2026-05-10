import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {createMenuSchema} from "@/lib/validations/menu";
import {MenuService} from "@/services/menuService";

const menuService = new MenuService()

export const POST = withAuth(async (request, _context) => {
    const params = await _context.params

    let reqBody = await request.formData()

    const data = {
        name: reqBody.get("name") || null,
        image: reqBody.get("image") || null,
    };

    const result = createMenuSchema.safeParse(data);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    let createMenuResponse = await menuService.createMenu(params.id, result.data)
    return NextResponse.json(
            createMenuResponse,
            {status: 201}
    )
}, ['ADMIN']);

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;
    const params = await _context.params

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const search = searchParams.get("search");
    const status = searchParams.get("status");
    const restaurantId = searchParams.get("restaurantId") || params.id || null;
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;

    let menusResponse = await menuService.getMenus(page,limit,search,status,restaurantId,sort,direction)
    return NextResponse.json(
            menusResponse,
            {status: 200}
    )
}, ['ADMIN']);
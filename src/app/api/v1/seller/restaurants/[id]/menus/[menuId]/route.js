import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {MenuService} from "@/services/menuService";
import {updateMenuSchema} from "@/lib/validations/menu";

const menuService = new MenuService()

export const PUT = withAuth(async (request, _context) => {
    let reqBody = await request.formData()

    const data = {
        name: reqBody.get("name") || null,
        image: reqBody.get("image") || null,
        status: reqBody.get("status") || null,
    };

    const result = updateMenuSchema.safeParse(data);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    Object.keys(result.data).forEach((key) => {result.data[key] == null ? delete result.data[key] : ''})
    const params = await _context.params

    let updateMenuResponse = await menuService.updateMenu(params.menuId ,result.data)
    return NextResponse.json(
            updateMenuResponse,
            {status: 200}
    )
}, ['SELLER'],async (request, context) => {
    const params = await context.params;
    return { menu: params.menuId };
});


export const GET = withAuth(async (request, _context) => {
    const params = await _context.params

    let getMenuDetailResponse = await menuService.getMenuDetail(params.menuId)
    return NextResponse.json(
            getMenuDetailResponse,
            {status: 200}
    )
}, ['SELLER'],async (request, context) => {
    const params = await context.params;
    return { menu: params.menuId };
});
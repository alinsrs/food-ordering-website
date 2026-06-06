import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {MenuService} from "@/services/menuService";

const menuService = new MenuService()

export const GET = withAuth(async (request, _context) => {
            const params = await _context.params

            let menuDetailResponse = await menuService.uiGetMenuDetail(params.menuSlug)
            return NextResponse.json(
                    menuDetailResponse,
                    {status: 200}
            )
        },[]
);
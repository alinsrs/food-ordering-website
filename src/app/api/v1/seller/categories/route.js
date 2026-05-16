import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {createCategorySchema} from "@/lib/validations/category";
import {CategoryService} from "@/services/categoryService";

const categoryService = new CategoryService()

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const search = searchParams.get("search");
    const status = searchParams.get("status");
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;

    let createCategoryResponse = await categoryService.getCategories(page,limit,search,'ENABLED',sort,direction)
    return NextResponse.json(
            createCategoryResponse,
            {status: 200}
    )
}, ['SELLER']);
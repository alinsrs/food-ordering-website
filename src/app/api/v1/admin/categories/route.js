import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {createCategorySchema} from "@/lib/validations/category";
import {CategoryService} from "@/services/categoryService";

const categoryService = new CategoryService()

export const POST = withAuth(async (request, _context) => {
    let reqBody = await request.formData()

    const data = {
        title: reqBody.get("title"),
        about: reqBody.get("about") || null,
        parentId: reqBody.get("parentId") || null,
        image: reqBody.get("image") || null,
    };

    const result = createCategorySchema.safeParse(data);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    let createCategoryResponse = await categoryService.createCategory(result.data)
    return NextResponse.json(
            createCategoryResponse,
            {status: 201}
    )
}, ['ADMIN']);

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const search = searchParams.get("search");
    const status = searchParams.get("status");
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;

    let createCategoryResponse = await categoryService.getCategories(page,limit,search,status,sort,direction)
    return NextResponse.json(
            createCategoryResponse,
            {status: 200}
    )
}, ['ADMIN']);
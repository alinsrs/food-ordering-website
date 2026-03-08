import {withAuth} from "@/lib/auth";
import {updateCategorySchema} from "@/lib/validations/category";
import {NextResponse} from "next/server";
import {CategoryService} from "@/services/categoryService";

const categoryService = new CategoryService()

export const PUT = withAuth(async (request, _context) => {
    let reqBody = await request.formData()

    const data = {
        title: reqBody.get("title") || null,
        about: reqBody.get("about") || null,
        parentId: reqBody.get("parentId") || null,
        image: reqBody.get("image") || null,
        status: reqBody.get("status") || null,
    };

    const result = updateCategorySchema.safeParse(data);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    Object.keys(result.data).forEach((key) => {result.data[key] == null ? delete result.data[key] : ''})
    const params = await _context.params

    let updateCategoryResponse = await categoryService.updateCategory(params.id ,result.data)
    return NextResponse.json(
            updateCategoryResponse,
            {status: 200}
    )
}, ['ADMIN']);

export const DELETE = withAuth(async (request, _context) => {
    const params = await _context.params

    let deleteCategoryResponse = await categoryService.deleteCategory(params.id)
    return NextResponse.json(
            deleteCategoryResponse,
            {status: 200}
    )
}, ['ADMIN']);
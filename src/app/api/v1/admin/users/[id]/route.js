import {withAuth} from "@/lib/auth";
import {updateCategorySchema} from "@/lib/validations/category";
import {NextResponse} from "next/server";
import {CategoryService} from "@/services/categoryService";
import {UserService} from "@/services/userService";

const userService = new UserService()

export const DELETE = withAuth(async (request, _context) => {
    const params = await _context.params

    let deleteUserResponse = await userService.deleteUser(params.id)
    return NextResponse.json(
            deleteUserResponse,
            {status: 200}
    )
}, ['ADMIN']);
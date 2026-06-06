import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {changePasswordSchema, userUpdateSchema} from "@/lib/validations/user";
import {getUserIdFromToken, getUserPhoneNumberFromToken} from "@/lib/tokenParser";

const userService = new UserService()

export const PUT = withAuth(async (request, _context) => {
    let reqBody = await request.json()

    const result = changePasswordSchema.safeParse(reqBody);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    const userPhoneNumber = getUserPhoneNumberFromToken(request)
    const userId = getUserIdFromToken(request)

    let updateUserPasswordResponse = await userService.updateUserPassword(userPhoneNumber,userId, result.data)
    return NextResponse.json(
            updateUserPasswordResponse,
            {status: 200}
    )
}, ['USER']);
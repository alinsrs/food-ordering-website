import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {getUserPhoneNumberFromToken} from "@/lib/tokenParser";
import {passwordSchema} from "@/lib/validations/user";

const userService = new UserService()

export const POST = withAuth(async (request, _context) => {
    let reqBody = await request.json()

    const result = passwordSchema.safeParse(reqBody);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    const userPhoneNumber = getUserPhoneNumberFromToken(request)

    let sendOtpToUserResponse = await userService.sendOtpToUser({phoneNumber: userPhoneNumber})
    return NextResponse.json(
            sendOtpToUserResponse,
            {status: 200}
    )
}, ['USER']);
import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {loginWithPasswordSchema, verifyOtpSchema} from "@/lib/validations/loginRegister";

const userService = new UserService()

export const POST = withAuth(async (request, _context) => {
    let reqBody = await request.json()
    const result = loginWithPasswordSchema.safeParse(reqBody);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    let loginResponse = await userService.loginWithPassword(result.data)

    return NextResponse.json(
            loginResponse,
            {status: 200}
    )
}, []);

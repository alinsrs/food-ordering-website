import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {verifyOtpSchema} from "@/lib/validations/loginRegister";

const userService = new UserService()

export const POST = withAuth(async (request, _context) => {
    let reqBody = await request.json()
    const result = verifyOtpSchema.safeParse(reqBody);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    let otpSentResponse = await userService.checkOtpAndLogin(result.data)
    return NextResponse.json(
            otpSentResponse,
            {status: 200}
    )
}, []);

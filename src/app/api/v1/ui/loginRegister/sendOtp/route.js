import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {sendOtpSchema} from "@/lib/validations/loginRegister";

const userService = new UserService()

export const POST = withAuth(async (request, _context) => {
    let reqBody = await request.json()
    const result = sendOtpSchema.safeParse(reqBody);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    let otpSentResponse = await userService.sendOtpToUser(result.data)
    return NextResponse.json(
            otpSentResponse,
            {status: 200}
    )
}, []);

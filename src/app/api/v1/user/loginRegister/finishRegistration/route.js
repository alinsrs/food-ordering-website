import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {finishRegistrationSchema} from "@/lib/validations/loginRegister";
import {MediaService} from "@/services/mediaService";
import {getUserIdFromToken} from "@/lib/tokenParser";

const userService = new UserService()
export const runtime = 'nodejs';

export const POST = withAuth(async (request, _context) => {
    let reqBody = await request.formData()

    const data = {
        firstName: reqBody.get("firstName"),
        lastName: reqBody.get("lastName"),
        email: reqBody.get("email") || null,
        password: reqBody.get("password"),
        profileImage: reqBody.get("profileImage") || null,
    };

    const result = finishRegistrationSchema.safeParse(data);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    let userId = getUserIdFromToken(request)
    let finishRegisterResponse = await userService.finishRegistration(userId,result.data)
    return NextResponse.json(
            finishRegisterResponse,
            {status: 200}
    )
}, ['USER','SELLER']);

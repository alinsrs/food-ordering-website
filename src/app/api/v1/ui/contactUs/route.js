import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {sendOtpSchema} from "@/lib/validations/loginRegister";
import {ContactUsService} from "@/services/contactUsService";
import {createContactUsSchema} from "@/lib/validations/contactUs";

const contactUsService = new ContactUsService()

export const POST = withAuth(async (request, _context) => {
    let reqBody = await request.json()
    const result = createContactUsSchema.safeParse(reqBody);

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    let createContactUsResponse = await contactUsService.createContactUsRequest(result.data)
    return NextResponse.json(
            createContactUsResponse,
            {status: 200}
    )
}, []);

import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {sendOtpSchema} from "@/lib/validations/loginRegister";
import {ContactUsService} from "@/services/contactUsService";
import {createContactUsSchema} from "@/lib/validations/contactUs";

const contactUsService = new ContactUsService()

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;
    const search = searchParams.get("search");

    let createContactUsResponse = await contactUsService.getContactUsRequests(page,limit,search,sort,direction)
    return NextResponse.json(
            createContactUsResponse,
            {status: 200}
    )
}, ['ADMIN']);

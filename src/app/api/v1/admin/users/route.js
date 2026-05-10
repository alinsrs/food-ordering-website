import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";

const userService = new UserService()

export const GET = withAuth(async (request, _context) => {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || null;
    const limit = Number(searchParams.get("limit")) || null;
    const search = searchParams.get("search");
    const status = searchParams.get("status");
    const role = searchParams.get("role");
    const sort = Number(searchParams.get("sort")) || null;
    const direction = Number(searchParams.get("direction")) || null;

    let getUserResponse = await userService.getUsers(page,limit,search,status,role,sort,direction)
    return NextResponse.json(
            getUserResponse,
            {status: 200}
    )
}, ['ADMIN']);
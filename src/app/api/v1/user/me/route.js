import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {getUserIdFromToken, getUserRoleFromToken} from "@/lib/tokenParser";

const userService = new UserService()

export const GET = withAuth(async (request, _context) => {

    let userId = getUserIdFromToken(request)
    let userDetail = await userService.getUserDetail(userId)
    return NextResponse.json(
            userDetail,
            {status: 200}
    )
}, []);

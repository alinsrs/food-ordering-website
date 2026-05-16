import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";

const userService = new UserService()


export const PATCH = withAuth(async (request, _context) => {
    const params = await _context.params

    let enableUserResponse = await userService.enableUser(params.id)
    return NextResponse.json(
            enableUserResponse,
            {status: 200}
    )
}, ['ADMIN']);
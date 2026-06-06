import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {UserService} from "@/services/userService";
import {userUpdateSchema} from "@/lib/validations/user";
import {getUserIdFromToken} from "@/lib/tokenParser";

const userService = new UserService()

export const PUT = withAuth(async (request, _context) => {
            let reqBody = await request.formData()

            const data = {
                firstName: reqBody.get("firstName") || null,
                lastName: reqBody.get("lastName") || null,
                email: reqBody.get("email") || null,
                profileImage: reqBody.get("profileImage") || null,
            };

            const result = userUpdateSchema.safeParse(data);

            if (!result.success) {
                throw {
                    error: result.error.flatten(),
                    status: 400
                }
            }

            Object.keys(result.data).forEach((key) => {
                result.data[key] == null ? delete result.data[key] : ''
            })

            const userId = getUserIdFromToken(request)

            let updateUserResponse = await userService.updateUser(userId, result.data)
            return NextResponse.json(
                    updateUserResponse,
                    {status: 200}
            )
        }, ['USER']);
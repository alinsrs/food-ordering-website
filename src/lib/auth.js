import {NextResponse} from 'next/server';
import {getUserRoleFromToken} from "@/lib/tokenParser";

export function withAuth(
        handler,
        requireRoles
) {
    return async (
            request,
            context
    ) => {
        try {
            if(requireRoles.length){
                let onboardingUserRole = getUserRoleFromToken(request)
                if(!requireRoles.includes(onboardingUserRole)){
                    throw {
                        status: 401,
                        errorMessages: ['You dont have permission to this property.']
                    }
                }
            }

            const result = await handler(request,context);

            if (result instanceof NextResponse) {
                return result;
            }

        } catch (error) {
            if(!error.status)
                error.status = 500
            return NextResponse.json(error, {status: error.status});
        }
    };
}
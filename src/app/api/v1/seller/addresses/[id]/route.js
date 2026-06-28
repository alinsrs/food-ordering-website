import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
 import {createAddressSchema} from "@/lib/validations/address";
import {getUserIdFromToken} from "@/lib/tokenParser";
import {AddressService} from "@/services/AddressService";

const addressService = new AddressService()

export const PUT = withAuth(async (request, _context) => {
    let reqBody = await request.json()

    const result = createAddressSchema.safeParse(reqBody)

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    Object.keys(result.data).forEach((key) => {result.data[key] == null ? delete result.data[key] : ''})
    const params = await _context.params

    let updateAddressResponse = await addressService.updateAddress(params.id, result.data)
    return NextResponse.json(
            updateAddressResponse,
            {status: 200}
    )
        }, ['SELLER'],
        async (request, context) => {
            const params = await context.params;
            return { address: params.id };
        }
);
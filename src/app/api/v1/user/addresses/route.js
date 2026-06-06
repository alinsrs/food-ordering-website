import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
 import {createAddressSchema} from "@/lib/validations/address";
import {getUserIdFromToken} from "@/lib/tokenParser";
import {AddressService} from "@/services/AddressService";

const addressService = new AddressService()

export const POST = withAuth(async (request, _context) => {
    let reqBody = await request.json()

    const result = createAddressSchema.safeParse(reqBody)

    if (!result.success) {
        throw {
            error: result.error.flatten(),
            status: 400
        }
    }

    let address = {...result.data}
    address.userId = getUserIdFromToken(request)

    let createAddressResponse = await addressService.createAddress(address)
    return NextResponse.json(
            createAddressResponse,
            {status: 201}
    )
        }, ['USER']
);

export const GET = withAuth(async (request, _context) => {
            const searchParams = request.nextUrl.searchParams;

            const page = Number(searchParams.get("page")) || null;
            const limit = Number(searchParams.get("limit")) || null;
            const search = searchParams.get("search");
            const sort = Number(searchParams.get("sort")) || null;
            const direction = Number(searchParams.get("direction")) || null;
            const userId = getUserIdFromToken(request)


            let addressesListResponse = await addressService.getAddresses(page,limit,search,sort,direction, userId)
            return NextResponse.json(
                    addressesListResponse,
                    {status: 200}
            )
        }, ['USER']
);
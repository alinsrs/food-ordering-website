import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {createAddressSchema, sellerCreateAddressSchema} from "@/lib/validations/address";
import {getUserIdFromToken, getUserRestaurantFromToken} from "@/lib/tokenParser";
import {AddressService} from "@/services/AddressService";

const addressService = new AddressService()

export const POST = withAuth(async (request, _context) => {
            let reqBody = await request.json()

            const result = sellerCreateAddressSchema.safeParse(reqBody)

            if (!result.success) {
                throw {
                    error: result.error.flatten(),
                    status: 400
                }
            }

            let address = {...result.data}
            address.userId = getUserIdFromToken(request)
            address.restaurantId = getUserRestaurantFromToken(request).id

            let createAddressResponse = await addressService.createAddress(address)
            return NextResponse.json(
                    createAddressResponse,
                    {status: 201}
            )
        }, ['SELLER'],
        async (request, context) => {
            const params = await context.params;
            return {restaurant: params.id};
        });


export const GET = withAuth(async (request, _context) => {
            const searchParams = request.nextUrl.searchParams;

            const page = Number(searchParams.get("page")) || null;
            const limit = Number(searchParams.get("limit")) || null;
            const search = searchParams.get("search");
            const sort = Number(searchParams.get("sort")) || null;
            const direction = Number(searchParams.get("direction")) || null;
            const restaurantId = getUserRestaurantFromToken(request).id


            let addressesListResponse = await addressService.getAddresses(page, limit, search, sort, direction, undefined, restaurantId)
            return NextResponse.json(
                    addressesListResponse,
                    {status: 200}
            )
        }, ['SELLER']
);
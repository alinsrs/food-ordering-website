import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {AddressService} from "@/services/AddressService";

const addressService = new AddressService()

export const GET = withAuth(async (request, _context) => {
    let provincesResponse = await addressService.getProvinces()
    return NextResponse.json(
            provincesResponse,
            {status: 200}
    )
},[]);
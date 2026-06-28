import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {AddressService} from "@/services/AddressService";

const addressService = new AddressService()

export const GET = withAuth(async (request, _context) => {
    const params = await _context.params

    let citiesResponse = await addressService.getCities(params.provinceId)
    return NextResponse.json(
            citiesResponse,
            {status: 200}
    )
},[]);
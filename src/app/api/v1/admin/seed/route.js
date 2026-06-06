import {withAuth} from "@/lib/auth";
import {NextResponse} from "next/server";
import {SeedService} from "@/services/SeedService";

const seedService = new SeedService()

export const POST = withAuth(async (request, _context) => {

    let seedResponse = await seedService.seed()
    return NextResponse.json(
            seedResponse,
            {status: 201}
    )
}, ['ADMIN']);


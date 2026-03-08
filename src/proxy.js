import { NextResponse } from 'next/server';

// For dev: allow localhost variations
// For prod: list your real frontend domains
const allowedOrigins = process.env.NODE_ENV === 'production'
        ? ['https://your-frontend.com', 'https://app.yourdomain.com']
        : ['http://192.168.1.9:3000', 'http://localhost:3000', 'http://127.0.0.1:3000'];

export function proxy(request) {
    if (!request.nextUrl.pathname.startsWith('/api')) {
        return NextResponse.next();
    }

    const origin = request.headers.get('origin') ?? '';

    let corsOrigin = '*';
    if (allowedOrigins.includes(origin)) {
        corsOrigin = origin;
    } else if (process.env.NODE_ENV !== 'production') {
        corsOrigin = origin;
    }

    const corsHeaders = {
        'Access-Control-Allow-Origin': corsOrigin,
        'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, Accept, Accept-Version',
        'Access-Control-Allow-Credentials': 'true',
        'Access-Control-Max-Age': '86400',
    };

    // Handle preflight OPTIONS requests
    if (request.method === 'OPTIONS') {
        return new NextResponse(null, {
            status: 204,
            headers: corsHeaders,
        });
    }

    // For normal requests: pass through + add headers
    const response = NextResponse.next();
    Object.entries(corsHeaders).forEach(([key, value]) => {
        response.headers.set(key, value);
    });

    return response;
}

export const config = {
    matcher: '/api/:path*',
};
import jwt from "jsonwebtoken";

const parseToken = (request) => {
    const token = request.headers.get('Authorization')
    if(!token){
        throw {
            error: ['Token is not present.'],
            status: 401
        }
    }
    let parsedToken = jwt.decode(token.split(" ")[1])
    let now = Date.now() / 1000
    if(now > parsedToken.exp){
        throw {
            error: ['Token is expired.'],
            status: 401
        }
    }
    return parsedToken;
}

export function getUserRoleFromToken(request) {
    let parsedToken = parseToken(request);
    return parsedToken.role
}

export function getUserIdFromToken(request) {
    let parsedToken = parseToken(request);
    return parsedToken.id
}

export function getUserRestaurantFromToken(request) {
    let parsedToken = parseToken(request);
    return parsedToken.restaurant
}

export function getUserAddressesFromToken(request) {
    let parsedToken = parseToken(request);
    return parsedToken.addresses
}

export function getUserPhoneNumberFromToken(request) {
    let parsedToken = parseToken(request);
    return parsedToken.phoneNumber
}
import jwt from "jsonwebtoken";

export function getUserRoleFromToken(request) {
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
    return parsedToken.role
}

export function getUserIdFromToken(request) {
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
    return parsedToken.id
}
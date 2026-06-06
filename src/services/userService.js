import {UserRepository} from "@/repositories/userRepository";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import {redis} from "@/lib/redis";
import {MediaService} from "@/services/mediaService";

export class UserService {
    userRepository
    mediaService

    constructor(prismaClient) {
        this.userRepository = new UserRepository(prismaClient);
        this.mediaService = new MediaService()
    }

    async getUserByPhoneNumber(phoneNumber){
        return await this.userRepository.findByPhoneNumber(phoneNumber);
    }

    async getUsers(page,limit,search,status,role,sort,direction) {
        return await this.userRepository.findPaginated({
            ...(page && {page}),
            ...(limit && {limit}),
            where: {
                ...(role && {role}),
                ...(status && {status}),
                ...(sort && {sort}),
                ...(direction && {direction}),
                ...((search && search.trim() !== "") && {firstName: {contains: search.trim(), mode: 'insensitive'},lastName: {contains: search.trim(), mode: 'insensitive'}}),
            },
            include: {
                password: false
            }
        })
    }

    async createUser(data){
        let foundUser = await this.getUserByPhoneNumber(data.phoneNumber)
        if(foundUser){
            throw {
                error: ['user with this phone Number exist'],
                status: 302
            }
        }
        let userData = {...data}
        userData.role = 'USER'
        return this.userRepository.create(userData)
    }

    async loginWithPassword(data){
        let foundUser = await this.getUserByPhoneNumber(data.phoneNumber)
        if(!foundUser)
            throw {
                status: 401,
                message: ['UserName or Password is wrong!']
            }
        let checkPass = bcrypt.compare(data.password, foundUser.password)
        if(!checkPass)
            throw {
                status: 401,
                message: ['UserName or Password is wrong!']
            }
        await redis.del(`otp:${data.phoneNumber}`)
        foundUser.isNew = false
        return await this.createToken(foundUser)
    }

    async sendOtpToUser(data) {
        let foundUser = await this.getUserByPhoneNumber(data.phoneNumber)
        if(foundUser?.status === 'DELETED' || foundUser?.status === 'DISABLED'){
            throw {
                error: ['کاربر غیرفعال میباشد با پشتیبانی تماس بگیرید.'],
                status: 403
            }
        }
        if(await redis.get(`otp:${data.phoneNumber}`)){
            throw {
                error: ['کد قبلا برای شما ارسال شده بعدا تلاش کنید.'],
                status: 425
            }
        }
        let arr = new Uint32Array(1)
        crypto.getRandomValues(arr)
        let otp = (arr[0] % 900000 + 100000).toString()
        console.log('your OTP is:' ,otp)
        otp = bcrypt.hashSync(otp, 8);
        await redis.set(`otp:${data.phoneNumber}`, otp, {
            EX: 60*3,
        });

        return {
            message: 'Otp sent.',
            hasPassword: !!foundUser && !!foundUser.password
        }
    }

    async loginRegister(data){
        let foundUser = await this.getUserByPhoneNumber(data.phoneNumber)
        if(!foundUser){
            foundUser = await this.createUser({phoneNumber:data.phoneNumber, role: 'USER'})
            foundUser.isNew = true
        }
        else if(!foundUser.firstName || !foundUser.lastName){
            foundUser.isNew = true
        }
        return await this.createToken(foundUser)
    }

    async createToken(data) {
        let res = {
            token: '',
            refreshToken: '',
            role: data.role,
            isNew: data.isNew || false
        }
        res.token = jwt.sign({
            exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24),
            id: data.id,
            role: data.role,
            restaurant: data.restaurant,
            addresses: data.addresses,
            phoneNumber: data.phoneNumber
        }, process.env.SECRET_KEY);
        res.refreshToken = jwt.sign({
            exp: Math.floor(Date.now() / 1000) + (60 * 60 * 240),
            id: data.id,
            role: data.role,
            restaurant: data.restaurant,
            addresses: data.addresses,
            phoneNumber: data.phoneNumber
        }, process.env.SECRET_KEY);
        return res
    }

    async checkOtpAndLogin(data) {
        let isOtpTrue = this.checkOtp(data)
        if(isOtpTrue){
            return await this.loginRegister(data)
        }
        else throw {
            error: 'OTP not correct.',
            status: 400
        }
    }

    async checkOtp(data) {
        let otp = await redis.get(`otp:${data.phoneNumber}`)
        if(otp){
            let checkOTP = await bcrypt.compare(data.otp , otp)
            if(checkOTP){
                await redis.del(`otp:${data.phoneNumber}`)
                return true
            }
            else return false
        }
        else {
            throw {
                error: ['otp not found.'],
                status: 404
            }
        }
    }

    async finishRegistration(id, data){
        let userData = {...data}
        if(userData.profileImage){
            const arrayBuffer = await userData.profileImage.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            userData.profileImage = await this.mediaService.saveFile(buffer, userData.profileImage.name ,'profiles');
        }
        if(userData.password)
            userData.password = await bcrypt.hash(userData.password, 10)
        let user  = await this.userRepository.update(id, userData)
        delete user.password
        return user
    }

    async getUserDetail(id){
        let userData = await this.userRepository.getById(id)
        if(!userData)
            throw {
                error: 'User not found',
                status: 404
            }
        else delete userData.password
        return userData
    }

    async updateUser(id,data){
        let userData = {...data}
        if(userData.profileImage){
            const arrayBuffer = await userData.profileImage.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            userData.profileImage = await this.mediaService.saveFile(buffer, userData.profileImage.name ,'profiles');
        }
        if(userData.password)
            userData.password = await bcrypt.hash(userData.password, 10)
        return this.userRepository.update(id,userData)
    }

    async deleteUser(id){
        const foundedUser = await this.getUserDetail(id)
        if(foundedUser.status === 'DELETED')
            throw {
                error: 'User already deleted.',
                status: 500
            }
        return this.userRepository.update(id, {status: 'DELETED'})
    }

    async disableUser(id){
        return this.userRepository.update(id, {status: 'DISABLED'})
    }

    async enableUser(id){
        return this.userRepository.update(id, {status: 'ENABLED'})
    }

    async updateUserPassword(phone, userId, data) {
        let isOtpTrue = await this.checkOtp({phoneNumber: phone, otp: data.otp})
        if(isOtpTrue)
            return await this.updateUser(userId, {password: data.password})
        else throw {
            error: 'OTP not correct.',
            status: 400
        }
    }
}

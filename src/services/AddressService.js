import {AddressRepository} from "@/repositories/addressRepository";
import {provinces} from "@/lib/constants/provinces";
import {cities} from "@/lib/constants/cities";

export class AddressService {
    addressRepository

    constructor(prismaClient) {
        this.addressRepository = new AddressRepository(prismaClient);
    }


    async getAddresses(page,limit,search,sort,direction, userId,restaurantId) {
        return this.addressRepository.findPaginated({
            ...(page && {page}),
            ...(limit && {limit}),
            ...(sort && {sort}),
            ...(direction && {direction}),
            where: {
                ...((search && search.trim() !== "") && {title: {contains: search.trim(), mode: 'insensitive'}}),
                ...(restaurantId && {restaurantId}),
                ...(userId && {userId}),
            },
        })
    }

    async createAddress(address) {
        return this.addressRepository.create(address)
    }

    async updateAddress(id,data){
        let addressData = {...data}
        return this.addressRepository.update(id,addressData)
    }

    async getProvinces(){
        return provinces
    }

    async getCities(provinceId){
        return cities.filter(city => city.provinceId == provinceId)
    }
}

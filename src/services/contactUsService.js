import {ContactUsRepository} from "@/repositories/contactusRepository";
import {buildCategoryChildrenInclude} from "@/lib/helper/categoryHelper";

export class ContactUsService {
    contactUsRepository

    constructor(prismaClient) {
        this.contactUsRepository = new ContactUsRepository(prismaClient);
    }

    async createContactUsRequest(contactData) {
        return this.contactUsRepository.create(contactData)
    }

    async getContactUsRequests(page,limit,search,sort,direction) {
        return this.contactUsRepository.findPaginated({
            ...(page && {page}),
            ...(limit && {limit}),
            ...(sort && {sort}),
            ...(direction && {direction}),
            where: {
                ...((search && search.trim() !== "") && {name: {contains: search.trim(), mode: 'insensitive'},message: {contains: search.trim(), mode: 'insensitive'}}),
            },
        })
    }
}

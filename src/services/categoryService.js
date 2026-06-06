import {CategoryRepository} from "@/repositories/categoryRepository";
import {buildCategoryChildrenInclude} from "@/lib/helper/categoryHelper";
import {MediaService} from "@/services/mediaService";
import {manualSlugify} from "@/lib/helper/slugify";

export class CategoryService {
    categoryRepository
    mediaService

    constructor(prismaClient) {
        this.categoryRepository = new CategoryRepository(prismaClient);
        this.mediaService = new MediaService()
    }


    async createCategory(data){
        let categoryData = {...data}
        let baseSlug = manualSlugify(categoryData.title);
        let counter = await this.categoryRepository.findCountBySlug(baseSlug)
        counter++
        baseSlug = counter > 1 ? `${baseSlug}-${counter}` : baseSlug
        categoryData.slug = baseSlug
        if(categoryData.image){
            const arrayBuffer = await categoryData.image.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            categoryData.image = await this.mediaService.saveFile(buffer, categoryData.image.name ,'categories');
        }
        return this.categoryRepository.create(categoryData)
    }

    async getCategories(page,limit,search,status,sort,direction){
        return await this.categoryRepository.findPaginated({
            ...(page && {page}),
            ...(limit && {limit}),
            ...(sort && {sort}),
            ...(direction && {direction}),
            where: {
                ...(status && {status}),
                ...((search && search.trim() !== "") && {title: {contains: search.trim(), mode: 'insensitive'}}),
                parentId: null,
            },
            include: buildCategoryChildrenInclude(5, status),
        })
    }

    async getCategoryDetail(id){
        let categoryData = await this.categoryRepository.findById(id)
        if(!categoryData)
            throw {
                error: 'Category not found',
                status: 404
            }
        return categoryData
    }

    async updateCategory(id,data){
        let categoryData = {...data}
        if(categoryData.image){
            const arrayBuffer = await categoryData.image.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            categoryData.image = await this.mediaService.saveFile(buffer, categoryData.image.name ,'categories');
        }
        if(categoryData.title) {
            let baseSlug = manualSlugify(categoryData.title);
            let counter = await this.categoryRepository.findCountBySlug(baseSlug)
            counter++
            baseSlug = counter > 1 ? `${baseSlug}-${counter}` : baseSlug
            categoryData.slug = baseSlug
        }
        return this.categoryRepository.update(id,categoryData)
    }

    async deleteCategory(id){
        const foundedCategory = await this.getCategoryDetail(id)
        if(foundedCategory.status === 'DELETED')
            throw {
                error: 'Category already deleted.',
                status: 500
            }
        return this.categoryRepository.update(id, {status: 'DELETED'})
    }

}

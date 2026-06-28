import { AddressRepository } from "@/repositories/addressRepository";
import { ContactUsRepository } from "@/repositories/contactusRepository";
import { FoodRepository } from "@/repositories/foodRepository";
import { MenuRepository } from "@/repositories/menuRepository";
import { RestaurantRepository } from "@/repositories/restaurantRepository";
import { CategoryRepository } from "@/repositories/categoryRepository";
import { UserRepository } from "@/repositories/userRepository";
import bcrypt from "bcryptjs";

export class SeedService {
    addressRepository;
    contactUsRepository;
    foodRepository;
    menuRepository;
    restaurantRepository;
    categoryRepository;
    userRepository;

    constructor(prismaClient) {
        this.addressRepository = new AddressRepository(prismaClient);
        this.contactUsRepository = new ContactUsRepository(prismaClient);
        this.foodRepository = new FoodRepository(prismaClient);
        this.menuRepository = new MenuRepository(prismaClient);
        this.restaurantRepository = new RestaurantRepository(prismaClient);
        this.categoryRepository = new CategoryRepository(prismaClient);
        this.userRepository = new UserRepository(prismaClient);
    }

    async seed() {
        console.log("🌱 Seeding database...");

        // ─── Clean up ───────────────────────────────────────────────────────────────
        await this.contactUsRepository.deleteMany();
        await this.foodRepository.deleteMany();
        await this.menuRepository.deleteMany();
        await this.addressRepository.deleteMany();
        await this.restaurantRepository.deleteMany();
        await this.categoryRepository.deleteMany();
        await this.userRepository.deleteMany();

        // ─── Users ──────────────────────────────────────────────────────────────────
        const hashedPassword = await bcrypt.hash("password123", 10);

        const admin = await this.userRepository.create({
            id: 'cmpjsq0yl0000bpkfgerjujj4',
            email: "admin@example.com",
            firstName: "Admin",
            lastName: "User",
            phoneNumber: "09100000001",
            role: "ADMIN",
            password: hashedPassword,
            status: "ENABLED",
        });

        const seller = await this.userRepository.create({
            id: 'cmpjsq0yr0001bpkf2av39qg3',
            email: "seller@example.com",
            firstName: "John",
            lastName: "Doe",
            phoneNumber: "09100000002",
            role: "SELLER",
            password: hashedPassword,
            status: "ENABLED",
        });

        const regularUser = await this.userRepository.create({
            id: 'cmpjsq0yt0002bpkfiidk5e9w',
            email: "user@example.com",
            firstName: "Jane",
            lastName: "Smith",
            phoneNumber: "09100000003",
            role: "USER",
            password: hashedPassword,
            status: "ENABLED",
        });

        console.log("✅ Users created");

        // ─── Categories ─────────────────────────────────────────────────────────────
        const fastFoodCategory = await this.categoryRepository.create({
            slug: "fast-food",
            title: "Fast Food",
            about: "Burgers, fries, and more",
            status: "ENABLED",
        });

        const pizzaCategory = await this.categoryRepository.create({
            slug: "pizza",
            title: "Pizza",
            about: "All kinds of pizza",
            status: "ENABLED",
            parentId: fastFoodCategory.id,
        });

        const burgerCategory = await this.categoryRepository.create({
            slug: "burger",
            title: "Burger",
            about: "Juicy burgers",
            status: "ENABLED",
            parentId: fastFoodCategory.id,
        });

        const drinkCategory = await this.categoryRepository.create({
            slug: "drinks",
            title: "Drinks",
            about: "Cold and hot beverages",
            status: "ENABLED",
        });

        const dessertCategory = await this.categoryRepository.create({
            slug: "desserts",
            title: "Desserts",
            about: "Sweet treats",
            status: "ENABLED",
        });

        console.log("✅ Categories created");

        // ─── Restaurant ─────────────────────────────────────────────────────────────
        const restaurant = await this.restaurantRepository.create({
            slug: "johns-kitchen",
            name: "John's Kitchen",
            about: "Best fast food in town",
            status: "ENABLED",
            phoneNumber: "02100000001",
            userId: seller.id,
        });

        console.log("✅ Restaurant created");

        // ─── Addresses ──────────────────────────────────────────────────────────────
        await this.addressRepository.create({
            title: "Restaurant Address",
            province: "Tehran",
            city: "Tehran",
            address: "123 Main Street",
            number: "12",
            phoneNumber: "02100000001",
            postalCode: "1234567890",
            lot: "51.3890",
            lat: "35.6892",
            userId: seller.id,
            restaurantId: restaurant.id,
        });

        await this.addressRepository.create({
            title: "Home",
            province: "Tehran",
            city: "Tehran",
            address: "456 Elm Street",
            number: "7",
            phoneNumber: "09100000003",
            postalCode: "9876543210",
            lot: "51.4000",
            lat: "35.7000",
            userId: regularUser.id,
        });

        console.log("✅ Addresses created");

        // ─── Menus ──────────────────────────────────────────────────────────────────
        const mainMenu = await this.menuRepository.create({
            name: "Main Menu",
            slug: "main-menu",
            status: "ENABLED",
            restaurantId: restaurant.id,
            userId: seller.id,
        });

        const drinkMenu = await this.menuRepository.create({
            name: "Drinks Menu",
            slug: "drinks-menu",
            status: "ENABLED",
            restaurantId: restaurant.id,
            userId: seller.id,
        });

        console.log("✅ Menus created");

        // ─── Foods ──────────────────────────────────────────────────────────────────
        await this.foodRepository.createMany([
            {
                name: "Classic Burger",
                slug: "classic-burger",
                ingredients: "Beef patty, lettuce, tomato, cheese, bun",
                price: 85000,
                maxOrder: 10,
                stock: 50,
                discountPercent: 10,
                status: "ENABLED",
                menuId: mainMenu.id,
                userId: seller.id,
                categoryId: burgerCategory.id,
            },
            {
                name: "Double Cheeseburger",
                slug: "double-cheeseburger",
                ingredients: "Double beef patty, double cheese, pickles, mustard, bun",
                price: 120000,
                maxOrder: 10,
                stock: 30,
                discountPercent: null,
                status: "ENABLED",
                menuId: mainMenu.id,
                userId: seller.id,
                categoryId: burgerCategory.id,
            },
            {
                name: "Margherita Pizza",
                slug: "margherita-pizza",
                ingredients: "Tomato sauce, mozzarella, fresh basil",
                price: 150000,
                maxOrder: 5,
                stock: 20,
                discountPercent: 15,
                status: "ENABLED",
                menuId: mainMenu.id,
                userId: seller.id,
                categoryId: pizzaCategory.id,
            },
            {
                name: "Pepperoni Pizza",
                slug: "pepperoni-pizza",
                ingredients: "Tomato sauce, mozzarella, pepperoni",
                price: 175000,
                maxOrder: 5,
                stock: 20,
                discountPercent: null,
                status: "ENABLED",
                menuId: mainMenu.id,
                userId: seller.id,
                categoryId: pizzaCategory.id,
            },
            {
                name: "Cola",
                slug: "cola-drink",
                ingredients: "Carbonated water, sugar, caramel color",
                price: 25000,
                maxOrder: 20,
                stock: 100,
                discountPercent: null,
                status: "ENABLED",
                menuId: drinkMenu.id,
                userId: seller.id,
                categoryId: drinkCategory.id,
            },
            {
                name: "Orange Juice",
                slug: "orange-juice",
                ingredients: "Fresh squeezed oranges",
                price: 35000,
                maxOrder: 20,
                stock: 60,
                discountPercent: 5,
                status: "ENABLED",
                menuId: drinkMenu.id,
                userId: seller.id,
                categoryId: drinkCategory.id,
            },
        ]);

        console.log("✅ Foods created");

        // ─── Contact Us ─────────────────────────────────────────────────────────────
        await this.contactUsRepository.createMany([
            {
                name: "Alice Johnson",
                email: "alice@example.com",
                phoneNumber: "09200000001",
                message: "Do you offer catering services?",
            },
            {
                name: "Bob Williams",
                email: "bob@example.com",
                phoneNumber: "09200000002",
                message: "I had a great experience with your food!",
            },
        ]);

        console.log("✅ ContactUs entries created");
        console.log("🎉 Seeding complete!");

        return {message: 'seed completed'}
    }
}

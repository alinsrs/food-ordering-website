import {z} from 'zod';

export const createAddressSchema = z.object(
        {
            title: z.string().nullable().optional(),
            lot: z.string().nullable().optional(),
            lat: z.string().nullable().optional(),
            province: z.string({required_error: 'استان الزامی می‌باشد'}),
            city: z.string({required_error: 'شهر الزامی می‌باشد'}),
            address: z.string({required_error: 'آدرس الزامی می‌باشد'}),
            number: z.string({required_error: 'پلاک الزامی می‌باشد'}),
            phoneNumber: z.string().nullable().optional(),
            postalCode: z.string({required_error: 'کد پستی الزامی می‌باشد'}),
            description: z.string().nullable().optional(),
        })

export const sellerCreateAddressSchema = z.object(
        {
            lot: z.string().nullable().optional(),
            lat: z.string().nullable().optional(),
            province: z.string({required_error: 'استان الزامی می‌باشد'}),
            city: z.string({required_error: 'شهر الزامی می‌باشد'}),
            address: z.string({required_error: 'آدرس الزامی می‌باشد'}),
            number: z.string({required_error: 'پلاک الزامی می‌باشد'}),
            phoneNumber: z.string().nullable().optional(),
            postalCode: z.string().optional().nullable(),
            description: z.string().nullable().optional(),
        })
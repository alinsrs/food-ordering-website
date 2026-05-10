import { z } from "zod";

export const statusEnum = z.enum(
        ["ENABLED", "DISABLED", "DELETED"],
        {
            errorMap: () => ({ message: "وضعیت نامعتبر است." }),
        }
).nullable().optional();

export const createRestaurantSchema = z.object({
    name: z
            .string({
                required_error: "عنوان الزامی است.",
                invalid_type_error: "عنوان معتبر نیست.",
            })
            .trim()
            .min(5, "عنوان نمی‌تواند کمتر از ۵ کاراکتر باشد.")
            .max(64, "عنوان نمی‌تواند بیشتر از ۶۴ کاراکتر باشد."),

    userPhoneNumber: z
            .string({
                required_error: "شماره موبایل الزامی است",
                invalid_type_error: "شماره موبایل باید رشته باشد",
            })
            .regex(/^09\d{9}$/, "شماره موبایل باید ۱۱ رقم و با 09 شروع شود"),
});

export const updateRestaurantSchema = z.object({
    name: z
            .string({
                required_error: "عنوان الزامی است.",
                invalid_type_error: "عنوان معتبر نیست.",
            })
            .trim()
            .min(5, "عنوان نمی‌تواند کمتر از ۵ کاراکتر باشد.")
            .max(64, "عنوان نمی‌تواند بیشتر از ۶۴ کاراکتر باشد.")
            .nullable()
            .optional(),

    logo: z
            .instanceof(File, {
                message: "فایل تصویر معتبر نیست.",
            })
            .optional()
            .nullable()
            .refine(
                    (file) => !file || file.size <= 5 * 1024 * 1024,
                    "حجم تصویر نباید بیشتر از ۵ مگابایت باشد."
            )
            .refine(
                    (file) =>
                            !file ||
                            ["image/jpeg", "image/png", "image/webp", "image/jpg"].includes(file.type),
                    "فرمت تصویر باید JPG، PNG یا WEBP باشد."
            ),

    about: z
            .string({
                invalid_type_error: "توضیحات معتبر نیست.",
            })
            .trim()
            .max(1000, "توضیحات نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد.")
            .optional()
            .nullable()
            .or(z.literal("")),

    phoneNumber: z
            .string({
                required_error: "شماره موبایل الزامی است",
                invalid_type_error: "شماره موبایل باید رشته باشد",
            })
            .regex(/^0\d{10}$/, "شماره باید ۱۱ رقم و با 0 شروع شود")
            .optional()
            .nullable(),

    status: statusEnum
});


export const sellerUpdateRestaurantSchema = z.object({
    logo: z
            .instanceof(File, {
                message: "فایل تصویر معتبر نیست.",
            })
            .optional()
            .nullable()
            .refine(
                    (file) => !file || file.size <= 5 * 1024 * 1024,
                    "حجم تصویر نباید بیشتر از ۵ مگابایت باشد."
            )
            .refine(
                    (file) =>
                            !file ||
                            ["image/jpeg", "image/png", "image/webp", "image/jpg"].includes(file.type),
                    "فرمت تصویر باید JPG، PNG یا WEBP باشد."
            ),

    about: z
            .string({
                invalid_type_error: "توضیحات معتبر نیست.",
            })
            .trim()
            .max(1000, "توضیحات نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد.")
            .optional()
            .nullable()
            .or(z.literal("")),

    phoneNumber: z
            .string({
                required_error: "شماره موبایل الزامی است",
                invalid_type_error: "شماره موبایل باید رشته باشد",
            })
            .regex(/^0\d{10}$/, "شماره باید ۱۱ رقم و با 0 شروع شود")
            .optional()
            .nullable(),
});



import { z } from "zod";

export const statusEnum = z.enum(
        ["ENABLED", "DISABLED", "DELETED"],
        {
            errorMap: () => ({ message: "وضعیت نامعتبر است." }),
        }
).nullable().optional();

export const createFoodSchema = z.object({
    name: z
            .string({
                required_error: "عنوان الزامی است.",
                invalid_type_error: "عنوان معتبر نیست.",
            })
            .trim()
            .min(5, "عنوان نمی‌تواند کمتر از ۵ کاراکتر باشد.")
            .max(64, "عنوان نمی‌تواند بیشتر از ۶۴ کاراکتر باشد."),

    image: z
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

    ingredients: z
            .string({
                invalid_type_error: "مواد تشکیل دهنده معتبر نیست.",
            })
            .trim()
            .min(30, "مواد تشکیل دهنده نمی‌تواند کمتر از ۵۰ کاراکتر باشد.")
            .max(400, "مواد تشکیل دهنده نمی‌تواند بیشتر از ۴۰۰ کاراکتر باشد.")
            .nullable()
            .optional(),

    maxOrder: z.number(
            {
                required_error: "ماکزیموم تعداد سفارش الزامی است.",
                invalid_type_error: "ماکزیموم تعداد سفارش معتبر نیست.",
            }
    )
            .min(1),

    discountPercent: z.number(
            {
                invalid_type_error: "مقدار تخفیف معتبر نیست.",
            }
    )
            .min(1)
            .max(100)
            .optional()
            .nullable(),

    stock: z.number(
            {
                required_error: "تعداد الزامی است.",
                invalid_type_error: "تعداد معتبر نیست.",
            }
    )
            .min(1),

    price: z
            .number({
                required_error: "قیمت الزامی است.",
                invalid_type_error: "قیمت معتبر نیست.",
            }),

    categoryId: z
            .string()
            .trim()
});

export const updateFoodSchema = z.object({
    name: z
            .string({
                required_error: "عنوان الزامی است.",
                invalid_type_error: "عنوان معتبر نیست.",
            })
            .trim()
            .min(5, "عنوان نمی‌تواند کمتر از ۵ کاراکتر باشد.")
            .max(64, "عنوان نمی‌تواند بیشتر از ۶۴ کاراکتر باشد.")
            .optional(),

    image: z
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

    ingredients: z
            .string({
                invalid_type_error: "مواد تشکیل دهنده معتبر نیست.",
            })
            .trim()
            .min(30, "مواد تشکیل دهنده نمی‌تواند کمتر از ۵۰ کاراکتر باشد.")
            .max(400, "مواد تشکیل دهنده نمی‌تواند بیشتر از ۴۰۰ کاراکتر باشد.")
            .nullable()
            .optional(),

    maxOrder: z.number(
            {
                required_error: "ماکزیموم تعداد سفارش الزامی است.",
                invalid_type_error: "ماکزیموم تعداد سفارش معتبر نیست.",
            }
    )
            .min(1)
            .optional(),

    discountPercent: z.number(
            {
                invalid_type_error: "مقدار تخفیف معتبر نیست.",
            }
    )
            .min(1)
            .max(100)
            .optional()
            .nullable(),

    stock: z.number(
            {
                required_error: "تعداد الزامی است.",
                invalid_type_error: "تعداد معتبر نیست.",
            }
    )
            .min(1)
            .optional(),

    price: z
            .number({
                required_error: "قیمت الزامی است.",
                invalid_type_error: "قیمت معتبر نیست.",
            })
            .optional(),

    categoryId: z
            .string()
            .trim().optional(),

    status: statusEnum
});


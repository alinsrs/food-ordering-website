import { z } from "zod";

export const categoryStatusEnum = z.enum(
        ["ENABLED", "DISABLED", "DELETED"],
        {
            errorMap: () => ({ message: "وضعیت نامعتبر است." }),
        }
).nullable().optional();

export const createCategorySchema = z.object({
    title: z
            .string({
                required_error: "عنوان الزامی است.",
                invalid_type_error: "عنوان معتبر نیست.",
            })
            .trim()
            .min(5, "عنوان نمی‌تواند کمتر از ۵ کاراکتر باشد.")
            .max(64, "عنوان نمی‌تواند بیشتر از ۶۴ کاراکتر باشد."),

    about: z
            .string({
                invalid_type_error: "توضیحات معتبر نیست.",
            })
            .trim()
            .max(1000, "توضیحات نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد.")
            .optional()
            .nullable()
            .or(z.literal("")),

    parentId: z
            .string({
                invalid_type_error: "شناسه دسته‌بندی والد معتبر نیست.",
            })
            .cuid("شناسه دسته‌بندی والد معتبر نیست.")
            .optional()
            .nullable()
            .or(z.literal(""))
            .transform((val) => (val === "" ? null : val)),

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
                            ["image/jpeg", "image/png", "image/webp"].includes(file.type),
                    "فرمت تصویر باید JPG، PNG یا WEBP باشد."
            ),
});

export const updateCategorySchema = z.object({
    title: z
            .string({
                required_error: "عنوان الزامی است.",
                invalid_type_error: "عنوان معتبر نیست.",
            })
            .trim()
            .min(5, "عنوان نمی‌تواند کمتر از ۵ کاراکتر باشد.")
            .max(64, "عنوان نمی‌تواند بیشتر از ۶۴ کاراکتر باشد.")
            .optional()
            .nullable(),

    about: z
            .string({
                invalid_type_error: "توضیحات معتبر نیست.",
            })
            .trim()
            .max(1000, "توضیحات نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد.")
            .optional()
            .nullable()
            .or(z.literal("")),

    parentId: z
            .string({
                invalid_type_error: "شناسه دسته‌بندی والد معتبر نیست.",
            })
            .cuid("شناسه دسته‌بندی والد معتبر نیست.")
            .optional()
            .nullable()
            .or(z.literal(""))
            .transform((val) => (val === "" ? null : val)),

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

    status: categoryStatusEnum
});


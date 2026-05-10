import { z } from "zod";

export const statusEnum = z.enum(
        ["ENABLED", "DISABLED", "DELETED"],
        {
            errorMap: () => ({ message: "وضعیت نامعتبر است." }),
        }
).nullable().optional();

export const createMenuSchema = z.object({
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
});

export const updateMenuSchema = z.object({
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

    status: statusEnum
});


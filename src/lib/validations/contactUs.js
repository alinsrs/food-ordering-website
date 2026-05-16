import {z} from "zod";

export const createContactUsSchema = z.object({
    name: z
            .string({
                required_error: "نام الزامی است",
                invalid_type_error: "نام باید رشته باشد",
            })
            .min(6, "نام باید حداقل ۶ کاراکتر باشد"),

    email: z
            .string({
                invalid_type_error: "ایمیل نامعتبر است",
            })
            .email("فرمت ایمیل صحیح نیست")
            .nullable()
            .optional(),

    phoneNumber: z
            .string({
                invalid_type_error: "شماره موبایل باید رشته باشد",
            })
            .regex(/^09\d{9}$/, "شماره موبایل باید ۱۱ رقم و با 09 شروع شود")
            .optional()
            .nullable(),

    message: z
            .string({
                required_error: "متن پیام الزامی است",
                invalid_type_error: "متن پیام باید رشته باشد",
            })
            .min(30, "متن پیام باید حداقل ۳۰ کاراکتر باشد")
            .max(600, "متن پیام باید حداکثر ۶۰۰ کاراکتر باشد"),
}).refine(
        (data) => {
            // At least one of email or phoneNumber should be present (and not null/empty)
            const hasEmail = data.email && data.email.trim() !== "";
            const hasPhone = data.phoneNumber && data.phoneNumber.trim() !== "";
            return hasEmail || hasPhone;
        },
        {
            message: "ایمیل یا شماره موبایل باید وارد شود",
            path: ["email"], // error will be attached to email field (you can change to "phoneNumber" or omit)
        }
);
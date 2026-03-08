import { z } from "zod";

export const verifyOtpSchema = z.object({
    otp: z
            .string({
                required_error: "کد تأیید الزامی است",
                invalid_type_error: "کد تأیید باید رشته باشد",
            })
            .length(6, "کد تأیید باید ۶ رقم باشد"),

    phoneNumber: z
            .string({
                required_error: "شماره موبایل الزامی است",
                invalid_type_error: "شماره موبایل باید رشته باشد",
            })
            .regex(/^09\d{9}$/, "شماره موبایل باید ۱۱ رقم و با 09 شروع شود"),
});

export const sendOtpSchema = z.object({
    phoneNumber: z
            .string({
                required_error: "شماره موبایل الزامی است",
                invalid_type_error: "شماره موبایل باید رشته باشد",
            })
            .regex(/^09\d{9}$/, "شماره موبایل باید ۱۱ رقم و با 09 شروع شود"),
});

export const loginWithPasswordSchema = z.object({
    phoneNumber: z
            .string({
                required_error: "شماره موبایل الزامی است",
                invalid_type_error: "شماره موبایل باید رشته باشد",
            })
            .regex(/^09\d{9}$/, "شماره موبایل باید ۱۱ رقم و با 09 شروع شود"),

    password: z
            .string({
                required_error: "رمز عبور الزامی است",
                invalid_type_error: "رمز عبور باید رشته باشد",
            })
            .min(9, "رمز عبور باید حداقل ۹ کاراکتر باشد")
            .regex(/[a-z]/, "رمز عبور باید شامل حداقل یک حرف کوچک باشد")
            .regex(/[A-Z]/, "رمز عبور باید شامل حداقل یک حرف بزرگ باشد")
            .regex(/[0-9]/, "رمز عبور باید شامل حداقل یک عدد باشد")
            .regex(/[^A-Za-z0-9]/, "رمز عبور باید شامل حداقل یک کاراکتر ویژه باشد"),
});

export const finishRegistrationSchema = z.object({
    firstName: z
            .string({
                required_error: "نام الزامی است",
                invalid_type_error: "نام باید رشته باشد",
            })
            .min(3, "نام باید حداقل ۳ کاراکتر باشد"),

    lastName: z
            .string({
                required_error: "نام خانوادگی الزامی است",
                invalid_type_error: "نام خانوادگی باید رشته باشد",
            })
            .min(5, "نام خانوادگی باید حداقل ۵ کاراکتر باشد"),

    email: z
            .string({
                invalid_type_error: "ایمیل نامعتبر است",
            })
            .email("فرمت ایمیل صحیح نیست")
            .nullable()
            .optional(),

    password: z
            .string({
                required_error: "رمز عبور الزامی است",
                invalid_type_error: "رمز عبور باید رشته باشد",
            })
            .min(9, "رمز عبور باید حداقل ۹ کاراکتر باشد")
            .regex(/[a-z]/, "رمز عبور باید شامل حروف کوچک باشد")
            .regex(/[A-Z]/, "رمز عبور باید شامل حروف بزرگ باشد")
            .regex(/[0-9]/, "رمز عبور باید شامل عدد باشد")
            .regex(/[^A-Za-z0-9]/, "رمز عبور باید شامل کاراکتر ویژه باشد"),

    profileImage: z
            .instanceof(File, {
                message: "فایل تصویر نامعتبر است",
            })
            .refine(
                    (file) => file.size <= 2 * 1024 * 1024,
                    "حجم تصویر نباید بیشتر از ۲ مگابایت باشد"
            )
            .refine(
                    (file) =>
                            ["image/jpeg", "image/png", "image/webp"].includes(file.type),
                    "فرمت تصویر باید jpeg یا png یا webp باشد"
            )
            .optional()
            .nullable(),
});


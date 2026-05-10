import Image from "next/image";

import Icon from "@mdi/react";
import {
    mdiContacts,
    mdiEmail,
    mdiEmailArrowLeft,
    mdiMapMarker,
    mdiPhone,
    mdiPost
} from "@mdi/js";

import ContactCard from "@/components/contactUs/ContactCard";
import ContactUsForm from "@/components/contactUs/contactUsForm";

export default function ContactUsPage() {


    const contactsInfo = [
        {
            icon: mdiEmail,
            title: 'آدرس ایمیل',
            description: 'برای ارسال درخواست ها به این ایمیل پیام دهید.',
            value: 'support@example.com',
        },

        {
            icon: mdiPhone,
            title: 'شماره تماس',
            description: 'برای دریافت اطلاعات و راهنمایی با این شماره تماس بگیرید.',
            value: '09123456789'
        },

        {
            icon: mdiPost,
            title: 'کد پستی',
            description: 'می‌توانید بسته‌های خود را به این کد پستی ارسال کنید.',
            value: '1234567890'
        },

        {
            icon: mdiMapMarker,
            title: 'دفتر مرکزی',
            description: 'به راحتی می‌توانید مارا در این مکان پیدا کنید.',
            value: 'نمایش آدرس روی نقشه'
        },
    ]


    return (
        <div className="w-full flex items-center justify-center">
            <div className="w-[90%] bg-background-2 max-w-480 rounded-xl p-6 flex flex-col gap-4">

                <div className="flex flex-col gap-4 items-center justify-center mb-15">
                    <div className="rounded-full p-4 bg-background-3">
                        <Icon path={mdiContacts} size={2}/>
                    </div>

                    <div className="flex flex-col gap-4 items-center justify-center mb-10">
                        <h2 className="text-2xl font-bold text-text-6xl text-text-6">
                            راه های ارتباطی با تیم ما
                        </h2>
                        <p className="text-sm font-normal text-text-6/70">
                            سوالی دارید؟ تیم پشتیبانی ما آماده پاسخگویی به شماست.
                        </p>
                    </div>

                    <div className="w-[85%]  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {contactsInfo.map((contactItem) => {
                            return (
                                <ContactCard contactInfo={contactItem} key={contactItem.title}> </ContactCard>
                            )

                        })}
                    </div>
                </div>

                <div className="w-[85%] mx-auto flex flex-col gap-4 items-center justify-center">
                    <div className="rounded-full p-4 bg-background-3">
                        <Icon path={mdiEmailArrowLeft} size={2}/>
                    </div>

                    <div className="flex flex-col gap-4 items-center justify-center mb-10">
                        <h2 className="text-2xl font-bold text-text-6xl text-text-6">
                            راه های ارتباطی با تیم ما
                        </h2>
                        <p className="text-sm font-normal text-text-6/70">
                            سوالی دارید؟ تیم پشتیبانی ما آماده پاسخگویی به شماست.
                        </p>
                    </div>
                    <div className="w-full aspect-auto grid grid-cols-1 lg:grid-cols-2">
                        <div className="hidden lg:block w-full h-full bg-background-3 p-5 pl-0 rounded-r-lg ">
                            <div className="w-full h-full relative">
                                <Image src={`/support.png`} alt={`پشتیبانی`} fill={true} className="rounded-r-lg"></Image>
                            </div>
                        </div>
                        <div className="w-full bg-background-3 p-5 lg:pr-0 rounded-l-lg relative">
                            <ContactUsForm/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

import ContactUsList from "@/components/admin/contactUs/contactUsList";

export default function AdminContactUsPage() {

    const requests = [
        {
            id: 1,
            name: "محمدرضا فرضی",
            email: "user1@example.com",
            phoneNumber: "09123456789",
            message: 'لورم ایپسوم متن ساختگی برای طراحان گرافیک',
            status: "read",
        },
        {
            id: 2,
            name: "علیرضا فرضی",
            email: "user2@example.com",
            phoneNumber: "09123456789",
            message: 'لورم ایپسوم متن ساختگی برای طراحان گرافیک',
            status: "call",
        },
        {
            id: 3,
            name: "حسین فرضی",
            email: "user3@example.com",
            phoneNumber: "09123456789",
            message: 'لورم ایپسوم متن ساختگی برای طراحان گرافیک',
            status: "unread",
        },
    ]

    return (
        <div className="w-full max-w-480 flex flex-col items-center justify-center my-10 gap-4 mx-auto">
            <div className="w-[80%] mx-auto flex justify-center items-center">
                <ContactUsList requests={requests}></ContactUsList>
            </div>
        </div>
    );
}

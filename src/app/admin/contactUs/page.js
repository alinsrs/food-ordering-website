import ContactUsList from "@/components/admin/contactUs/contactUsList";

export default function AdminContactUsPage() {

    return (
        <div className="w-full flex flex-col overflow-x-scroll items-start justify-center mx-auto p-4">
            <div className="flex flex-col gap-6 mx-auto">
                <h1 className="text-2xl font-bold">
                    درخواست های ارتباط
                </h1>
                <ContactUsList></ContactUsList>
            </div>
        </div>
    );
}

import ProfileAddressCard from "@/components/cards/ProfileAddressCard";
import AddAddressButton from "@/components/address/addAddressButton";

export default function userAddressesPage() {

    const addressesData = [
        {
            id: '1',
            addressTitle: {
                title: 'عنوان آدرس',
                value: 'خانه'
            },
            address: {
                title: 'نشانی',
                value: 'تبریز، ولیعصر،'
            },
            phoneNumber: {
                title: 'شماره تماس',
                value: '09123456789'
            },
        },
        {
            id: '2',
            addressTitle: {
                title: 'عنوان آدرس',
                value: 'خانه'
            },
            address: {
                title: 'نشانی',
                value: 'تبریز، ولیعصر،'
            },
            phoneNumber: {
                title: 'شماره تماس',
                value: '09123456789'
            },
        },
        {
            id: '3',
            addressTitle: {
                title: 'عنوان آدرس',
                value: 'خانه'
            },
            address: {
                title: 'نشانی',
                value: 'تبریز، ولیعصر،'
            },
            phoneNumber: {
                title: 'شماره تماس',
                value: '09123456789'
            },
        },
    ]


    return (
        <div className="w-full p-4 gap-6 flex flex-col ">

            <h3 className="text-text-6 font-black text-xl">
                آدرس‌ها
            </h3>

            <div className="w-full flex justify-end">
                <AddAddressButton />
            </div>


            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {addressesData.map((addressData, index) => (
                    <div key={addressData.id} className="w-full flex items-center justify-center">
                        <ProfileAddressCard addressData={addressData}/>
                    </div>
                ))}
            </div>

        </div>
    );
}

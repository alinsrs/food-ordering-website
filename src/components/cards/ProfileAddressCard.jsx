import EditAddressButton from "@/components/address/editAddressbutton";

export default function ProfileAddressCard({addressData, onSuccess}) {


    return (
        <div className="w-full h-full flex flex-col gap-4 p-4 bg-background-3 rounded-lg">
            <div className="w-full flex justify-end">
                <EditAddressButton addressData={addressData} onSuccess={onSuccess} />
            </div>
            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    عنوان آدرس :
                </strong>
                <p>
                    {addressData.title}
                </p>
            </div>

            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    استان :
                </strong>
                <p>
                    {addressData.province}
                </p>
            </div>

            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    شهر :
                </strong>
                <p>
                    {addressData.city}
                </p>
            </div>

            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    آدرس :
                </strong>
                <p className="break-all">
                    {addressData.address}
                </p>
            </div>

            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    پلاک :
                </strong>
                <p>
                    {addressData.number}
                </p>
            </div>

            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    کد پستی :
                </strong>
                <p>
                    {addressData.postalCode}
                </p>
            </div>

            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    شماره تماس :
                </strong>
                <p>
                    {addressData.phoneNumber}
                </p>
            </div>

            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    توضیحات :
                </strong>
                <p>
                    {addressData.description}
                </p>
            </div>
        </div>
    )
}
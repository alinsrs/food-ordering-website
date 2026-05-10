import EditAddressButton from "@/components/address/editAddressbutton";

export default function ProfileAddressCard({addressData}) {
    return (
        <div className="w-full flex flex-col gap-4 p-4 bg-background-3 rounded-lg">
            <div className="w-full flex justify-end">
                <EditAddressButton addressData={addressData}/>
            </div>
            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    {addressData.addressTitle.title} :
                </strong>
                <p>
                    {addressData.addressTitle.value}
                </p>
            </div>

            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    {addressData.address.title} :
                </strong>
                <p>
                    {addressData.address.value}
                </p>
            </div>

            <div className="w-full flex flex-wrap gap-2">
                <strong className="">
                    {addressData.phoneNumber.title} :
                </strong>
                <p>
                    {addressData.phoneNumber.value}
                </p>
            </div>
        </div>
    )
}
export default function LastOrdersCart({orderData}) {


    const onViewDetails = () => {

    }

    return (
        <div className="bg-background-3/70 rounded-lg shadow-md p-4 flex items-center justify-between w-full">
            {/* بخش اطلاعات سفارش */}
            <div className="flex items-center grow flex-wrap gap-6 justify-between">
                {/* شماره سفارش و تاریخ */}
                <div className="flex flex-col gap-3 bg-background-3 lg:bg-transparent p-3 rounded-md">
                    <p className="text-sm font-bold text-text-6">شماره سفارش</p>
                    <p className="font-semibold text-text-6/80">{orderData.orderNumber}</p>
                </div>
                <div className="flex flex-col gap-3 bg-background-3 lg:bg-transparent p-3 rounded-md">
                    <p className="text-sm text-text-6 font-bold">تاریخ</p>
                    <p className="font-semibold text-text-6/80">{orderData.orderDate}</p>
                </div>

                {/* نام رستوران */}
                <div className="flex flex-col gap-3 bg-background-3 lg:bg-transparent p-3 rounded-md">
                    <p className="text-sm text-text-6 font-bold">رستوران</p>
                    <p className="font-semibold text-text-6">{orderData.restaurantName}</p>
                </div>

                {/* مجموع قیمت */}
                <div className="flex flex-col gap-3 bg-background-3 lg:bg-transparent p-3 rounded-md">
                    <p className="text-sm text-text-6 font-bold">مجموع قیمت</p>
                    <p className="font-semibold text-lg text-primary-default">{orderData.totalPrice}</p>
                </div>

            {/* دکمه جزئیات سفارش */}
                <button
                    className="bg-primary-default hover:bg-primary-hover cursor-pointer text-text-6 font-bold py-2 px-4 rounded-md transition duration-200 ease-in-out"
                >
                    جزئیات سفارش
                </button>
            </div>
        </div>
    );
};
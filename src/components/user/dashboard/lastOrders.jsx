import LastOrdersCart from "@/components/orders/lastOrdersCart";

export default function LastOrders() {

    const ordersData = [
        {
            orderNumber: 1,
            orderDate: '1404/01/01',
            restaurantName: 'Test1',
            totalPrice: 1100000,
        },
        {
            orderNumber: 2,
            orderDate: '1404/01/01',
            restaurantName: 'Test2',
            totalPrice: 1100000,
        },
        {
            orderNumber: 3,
            orderDate: '1404/01/01',
            restaurantName: 'Test3',
            totalPrice: 1100000,
        },
        {
            orderNumber: 4,
            orderDate: '1404/01/01',
            restaurantName: 'Test4',
            totalPrice: 1100000,
        },
    ]

    return (
        <div className="w-full flex flex-col gap-4">
            <h3 className="text-xl font-bold text-start text-text-6 mr-4">
                آخرین سفارشات
            </h3>
            <div className="w-full flex flex-col gap-2">
                {ordersData.map((orderData, index) => (
                    <LastOrdersCart key={orderData.orderNumber} orderData={orderData}/>
                ))}
            </div>
        </div>
    )
}
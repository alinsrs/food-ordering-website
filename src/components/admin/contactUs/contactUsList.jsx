export default function ContactUsList({requests}) {
    return (
        <div className="overflow-x-auto w-full bg-background-1 rounded-xl shadow border border-background-3">
            <table className="w-full text-sm text-right">
                <thead className="bg-background-3 text-text-6">
                <tr>
                    <th className="p-4">ردیف</th>
                    <th className="p-4">نام</th>
                    <th className="p-4">شماره تماس</th>
                    <th className="p-4">ایمیل</th>
                    <th className="p-4">متن پیام</th>
                    <th className="p-4">وضعیت</th>
                    <th className="p-4">عملیات</th>
                </tr>
                </thead>
                <tbody>
                {requests.map((request, index) => (
                    <tr key={index} className="border-t border-background-3 bg-background-1 transition">

                        {/*Counter*/}
                        <td className="p-4">
                            {index + 1}
                        </td>

                        {/*Name*/}
                        <td className="p-4">
                            {request.name}
                        </td>

                        {/*Phone Number*/}
                        <td className="p-4">
                            {request.phoneNumber}
                        </td>

                        {/*Email*/}
                        <td className="p-4">
                            {request.email}
                        </td>

                        {/*Message*/}
                        <td className="p-4">
                            {request.message}
                        </td>

                        {/*Status*/}
                        <td className="p-4">
                            {request.status === "unread" && <span className="text-error-1 px-2 py-1 bg-error-1/10 rounded-md">بررسی نشده </span>}
                            {request.status === "read" && <span className="text-warning-1 px-2 py-1 bg-warning-1/10 rounded-md">در حال بررسی </span>}
                            {request.status === "call" && <span className="text-success-1 px-2 py-1 bg-success-1/10 rounded-md">بررسی شده </span>}
                        </td>
                        <td className="p-4">
                            {request.status === "unread" &&
                                <div className="flex gap-2">
                                    <button className="w-full min-w-max px-3 py-2 text-xs rounded-md bg-background-3 text-text-6 hover:bg-background-4 transition cursor-pointer"
                                    >
                                        خوانده شد
                                    </button>
                                    <button className="w-full min-w-max px-3 py-2 text-xs rounded-md bg-background-3 text-text-6 hover:bg-background-4 transition cursor-pointer"
                                    >
                                        بررسی شد
                                    </button>
                                </div>}
                            {request.status === "read" && <div className="flex gap-2">
                                <button className="w-full min-w-max px-3 py-2 text-xs rounded-md bg-background-3 text-text-6 hover:bg-background-4 transition cursor-pointer"
                                >
                                    خوانده نشده
                                </button>
                                <button className="w-full min-w-max px-3 py-2 text-xs rounded-md bg-background-3 text-text-6 hover:bg-background-4 transition cursor-pointer"
                                >
                                    بررسی شد
                                </button>
                            </div>}
                            {request.status === "call" && <div className="flex gap-2">
                                <button className="w-full min-w-max px-3 py-2 text-xs rounded-md bg-background-3 text-text-6 hover:bg-background-4 transition cursor-pointer"
                                >
                                    خوانده نشد
                                </button>
                                <button className="w-full min-w-max px-3 py-2 text-xs rounded-md bg-background-3 text-text-6 hover:bg-background-4 transition cursor-pointer"
                                >
                                    خوانده شد
                                </button>
                            </div>}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}
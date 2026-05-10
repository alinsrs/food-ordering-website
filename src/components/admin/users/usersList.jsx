import Link from "next/link";

export default function UsersList({users}) {
    return (
        <div className="overflow-x-auto w-full bg-background-1 rounded-xl shadow border border-background-3">
            <table className="w-full text-sm text-right">
                <thead className="bg-background-3 text-text-6">
                <tr>
                    <th className="p-4">ردیف</th>
                    <th className="p-4">نام کاربری</th>
                    <th className="p-4">شماره تماس</th>
                    <th className="p-4">نام</th>
                    <th className="p-4">ایمیل</th>
                    <th className="p-4">نقش</th>
                    <th className="p-4 text-center">عملیات</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user, index) => (
                    <tr key={user.id}
                        className="border-t border-background-3 bg-background-1 transition"
                    >
                        {/*counter*/}
                        <td className="p-4">
                            {index + 1}
                        </td>

                        {/* Username */}
                        <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                            {user.username}
                        </td>

                        {/* Phone number */}
                        <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                            {user.phoneNumber}
                        </td>

                        {/* Name */}
                        <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                            {user.name}
                        </td>

                        {/* Email */}
                        <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                            {user.email}
                        </td>

                        {/* Role */}
                        <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                            {user.role}
                        </td>

                        {/* Actions */}
                        <td className="p-4">
                            <div className="flex items-center justify-center gap-2">

                                <Link href={`/admin/users/${user.id}`}
                                    className="px-3 py-2 text-xs rounded-md bg-background-3 text-text-6 hover:bg-background-4 transition cursor-pointer"
                                >
                                    ویرایش
                                </Link>

                                <button
                                    className="px-3 py-2 text-xs rounded-md bg-primary-default/10 text-primary-default hover:bg-primary-default/20 transition cursor-pointer"
                                >
                                    حذف
                                </button>

                            </div>
                        </td>

                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}
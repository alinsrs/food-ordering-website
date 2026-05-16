"use client";

import React, {useEffect, useState} from "react";
import {ACTIVE_USER, BLOCK_USER, DELETE_USER, GET_USERS} from "@/lib/endPoints/endPoints";

export default function UsersList() {

    const [role, setRole] = useState('');
    const [users, setUsers] = useState([]);

    const getUsers = async () => {
        GET_USERS(role ? `role=${role}` : '').then(res => setUsers(res.data));
    }

    const deleteUser = async (id) => {
        await DELETE_USER(id);
        getUsers();
    }

    const disableUser = async (id) => {
        await BLOCK_USER(id);
        getUsers();
    }
    const reActiveUser = async (id) => {
        await ACTIVE_USER(id)
        getUsers();
    }

    useEffect(() => {
        getUsers();
    }, [role])

    return (
        <div className="flex flex-col gap-6">
            <div className="w-full flex items-center justify-start gap-4">
                <span>
                    کاربران با نقش :
                </span>
                <select className="w-max px-3 py-1.5 bg-background-1 border-2 border-text-6"
                        onChange={(e) => {
                            setRole(e.target.value)
                        }} value={role}>
                    <option value="ADMIN">ادمین</option>
                    <option value="SELLER">فروشنده</option>
                    <option value="USER">کاربر</option>
                    <option value="">همه کاربران</option>
                </select>
            </div>

            <div className="overflow-x-auto w-full bg-background-1 rounded-xl shadow border border-background-3">
                <table className="w-full text-sm text-right">
                    <thead className="bg-background-3 text-text-6">
                    <tr>
                        <th className="p-4">ردیف</th>
                        <th className="p-4">نام</th>
                        <th className="p-4">نام خانوادگی</th>
                        <th className="p-4">شماره تماس</th>
                        <th className="p-4">ایمیل</th>
                        <th className="p-4">نقش</th>
                        <th className="p-4">وضعیت</th>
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

                            {/* first name */}
                            <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                                {user.firstName}
                            </td>

                            {/* last name */}
                            <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                                {user.lastName}
                            </td>

                            {/* Phone number */}
                            <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                                {user.phoneNumber}
                            </td>

                            {/* Email */}
                            <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                                {user.email}
                            </td>

                            {/* Role */}
                            <td className="p-4 font-medium text-text-6 text-sm min-w-24 md:min-w-30">
                                {user.role}
                            </td>

                            {/* Status */}
                            <td className="p-4 min-w-24 md:min-w-30">
                            <span
                                className={`px-3 py-2 rounded-full text-xs ${
                                    user.status === "ENABLED"
                                        ? "bg-green-100 text-green-600"
                                        : user.status === "DISABLED" ? "bg-yellow-100 text-yellow-600"
                                            : "bg-red-100 text-red-600"
                                }`}
                            >
                                {user.status === "ENABLED" ? "فعال" : user.status === "DISABLED" ? "غیرفعال" : "حذف شده"}
                            </span>
                            </td>

                            {/* Actions */}
                            <td className="p-4 w-min">
                                <div className="flex items-center justify-between gap-2">

                                    <button
                                        className="px-3 py-2 text-xs rounded-md bg-primary-default text-text-6 hover:bg-primary-default/80
                                         transition cursor-pointer whitespace-nowrap"
                                        onClick={() => user.status === "ENABLED" ? disableUser(user.id) : reActiveUser(user.id)}
                                    >
                                        {user.status === "ENABLED" ? 'مسدود کردن' : 'فعال کردن'}
                                    </button>

                                    <button
                                        className="px-3 py-2 text-xs rounded-md bg-primary-default/10 text-primary-default hover:bg-primary-default/20
                                         transition cursor-pointer"
                                        onClick={() => deleteUser(user.id)}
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
        </div>
    )
}
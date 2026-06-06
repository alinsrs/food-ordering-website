"use client";

import {GET_CONTACTUS} from "@/lib/endPoints/endPoints";
import {useEffect, useState} from "react";
import Modal from "@/components/Modal";

export default function ContactUsList() {

    const [requests, setRequests] = useState([]);
    const [selectedRequest, setSelectedRequest] = useState({});
    const [isOpen, setIsOpen] = useState(false);

    const getRequests = async () => {
        GET_CONTACTUS().then(result => {
            setRequests(result.data);
        })
    }

    useEffect(() => {
        getRequests();
    }, []);

    const openModal = (req) => {
        setSelectedRequest(req);
        setIsOpen(true);
    }

    const closeModal = () => {
        setIsOpen(false);
    }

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
                        <td className="p-4 max-w-60 overflow-x-scroll">
                            <p>
                                {request.message?.length > 100
                                    ? request.message.slice(0, 100) + "..."
                                    : request.message}
                            </p>
                        </td>

                        <td className="p-4">
                            <div className="flex gap-2">
                                <button
                                    className="w-full min-w-max px-3 py-2 text-xs rounded-md bg-primary-default text-text-6 hover:bg-background-4 transition cursor-pointer"
                                    onClick={() => openModal(request)}
                                >
                                    خواندن پیام
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <Modal isOpen={isOpen} onClose={closeModal}>
                <div className="w-full flex flex-col gap-4 text-text-6">
                    <div className="flex gap-3">
                        <label className="whitespace-nowrap font-bold">
                            نام فرستنده :
                        </label>
                        <p>
                            {selectedRequest.name}
                        </p>
                    </div>

                    {selectedRequest.phoneNumber && (<div className="flex gap-3">
                            <label className="whitespace-nowrap font-bold">
                                شماره تماس :
                            </label>
                            <p>
                                {selectedRequest.phoneNumber}
                            </p>
                        </div>
                    )}

                    {selectedRequest.email && (<div className="flex gap-3">
                            <label className="whitespace-nowrap font-bold">
                                ایمیل :
                            </label>
                            <p>
                                {selectedRequest.email}
                            </p>
                        </div>
                    )}

                    <div className="flex flex-col gap-3">
                        <label className="whitespace-nowrap font-bold">
                            متن پیام :
                        </label>
                        <p className="text-justify">
                            {selectedRequest.message}
                        </p>
                    </div>
                </div>
            </Modal>
        </div>
    )
}
"use client";

import { useEffect } from "react";
import Icon from "@mdi/react";
import { mdiClose, mdiAlertCircleOutline } from "@mdi/js";

export default function ErrorToast({ message, onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 4000);

        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div className="flex items-center gap-3 bg-red-100 text-red-600 px-4 py-3 rounded-xl shadow-lg min-w-[260px]">
                <Icon path={mdiAlertCircleOutline} size={1} />
                <span className="text-sm flex-1">{message}</span>

                <button onClick={onClose} className="cursor-pointer">
                    <Icon path={mdiClose} size={0.9} />
                </button>
            </div>
        </div>
    );
}
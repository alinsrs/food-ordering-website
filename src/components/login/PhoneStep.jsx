

import {SEND_OTP} from "@/lib/endPoints/endPoints";
import {mdiClose} from "@mdi/js";
import Icon from "@mdi/react";
import {useState} from "react";

export default function PhoneStep({phone, setPhone, onSendOTP, setAuthOpen}) {

    const [apiError, setApiError] = useState(null);

    const handleSendPhone = () => {
        if (phone.length === 11) {
            SEND_OTP({phoneNumber: phone}).then(result => {
                setApiError(result.error);
                onSendOTP(result.hasPassword)
            });
        }
    };

    const closeModal = () => {
        setAuthOpen(false)
        setPhone("")
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex gap-6 items-center justify-center relative">
                <Icon path={mdiClose} size={1} className="text-text-6 cursor-pointer absolute right-0" onClick={closeModal} />
                <h2 className="text-center text-lg font-semibold text-text-6">ورود / ثبت‌نام</h2>
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm text-text-6">شماره همراه</label>
                <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="border rounded-md border-text-6 text-text-6 p-3 text-center outline-none focus:border-2"
                    placeholder="0912..."
                />
                {apiError && <p>
                    {apiError}
                </p>}
            </div>

            <button
                onClick={handleSendPhone}
                disabled={phone.length !== 11}
                className="bg-primary-default text-text-6 py-3 rounded-md disabled:opacity-50 cursor-pointer"
            >
                ورود
            </button>
        </div>
    );
}
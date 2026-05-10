"use client";


import Icon from "@mdi/react";

export default function ContactCard({contactInfo}) {

    const copyText = (text) => {
        navigator.clipboard.writeText(text);

        alert('Copied!');
    }


    return (
        <div className="w-full rounded-lg flex flex-col gap-4 p-4 justify-between items-start bg-background-3">
            <div className="rounded-full p-4 shadow bg-background-4">
                <Icon path={contactInfo.icon} size={1.5}></Icon>
            </div>

            <h3 className="text-lg font-bold text-text-6">
                {contactInfo.title}
            </h3>
            <p className="font-bold text-text-6/70">
                {contactInfo.description}
            </p>

            <button className=" w-full py-3 px-4 rounded-lg shadow-lg border border-text-6/40 wrap-anywhere"
                    onClick={() => copyText(contactInfo.value)}>
                {contactInfo.value}
            </button>
        </div>
    )
}
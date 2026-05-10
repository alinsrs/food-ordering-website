"use client";

import {useEffect, useRef} from "react";


export default function Modal({
                                  isOpen,
                                  onClose,
                                  children,
                              }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            dialog.showModal();
            document.body.style.overflow = "hidden";
        } else {
            dialog.close();
            document.body.style.overflow = "auto";
        }
    }, [isOpen]);

    useEffect(() => {
        const handler = (e) => {
            if (e.key === "Escape" && isOpen) onClose();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [isOpen, onClose]);


    const handleBackdropClick = (e) => {
        if (e.target === dialogRef.current) {
            onClose();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className="p-0 border-none bg-background-1 backdrop:bg-black/40"
        >
            <div className="fixed inset-0 flex items-end md:items-center justify-center" onClick={onClose}>
                <div
                    className="modal-panel w-full h-full md:h-auto
                                md:max-w-md bg-background-1
                                md:rounded-2xl p-6 relative"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/*/!* Close Button *!/*/}
                    {/*<button*/}
                    {/*    onClick={onClose}*/}
                    {/*    className="absolute text-text-6 top-4 right-4 z-10 cursor-pointer"*/}
                    {/*>*/}
                    {/*    <Icon path={mdiClose} size={1}/>*/}
                    {/*</button>*/}

                    <div className="p-6 my-auto max-h-[80vh] overflow-y-auto scrollbar-hide">
                        {children}
                    </div>
                </div>
            </div>
        </dialog>
    );
}
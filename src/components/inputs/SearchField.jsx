import Icon from '@mdi/react';
import {mdiMagnify, mdiClose} from "@mdi/js";

export default function SearchField({placeHolder, value, onChange, onClear, disabled}) {

    const handleKeyDown = (e) => {
        if (e.key === "Escape" && value && !disabled) {
            onClear?.();
        }
    };

    return (
        <div
            className="w-full relative flex gap-2.5 border-2 border-text-5 hover:border-text-3 p-2 rounded-md min-h- h-10 justify-center items-center text-sm">
            {value && !disabled && (
                <button
                    type="button"
                    onClick={onClear}
                    className="mr-3 hover:opacity-70 transition cursor-pointer duration-200 focus:outline-none"
                >
                    <Icon path={mdiClose} size={0.8} className="text-text-5/80"/>
                </button>
            )}
            <input className="w-full outline-0 px-0.5 md:px-3 text-text-6"
                   onKeyDown={handleKeyDown}
                   type="text" value={value} onChange={onChange}
                   disabled={disabled} placeholder={placeHolder}/>

            <button>
                <Icon className="text-text-5/80 min-w-6 font-bold" path={mdiMagnify} size={1}/>
            </button>

        </div>
    );
}
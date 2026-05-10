import Icon from "@mdi/react";

export default function BoxIcon({icon, data}) {
    return (
        <div className="w-full h-full max-w-155 flex flex-col gap-4 p-4 rounded-xl bg-background-3">
            <div className="rounded-xl w-full p-6 md:p-2 lg:p-4 flex justify-center items-center bg-linear-90 from-primary-default/15 via-primary-default to-primary-default/15">
                <Icon path={icon} size={2}></Icon>
            </div>
            <div className="flex gap-1 items-center justify-center w-full h-full text-center">
                <div>
                    {data.value} {data.title}
                </div>
            </div>
        </div>
    )
}
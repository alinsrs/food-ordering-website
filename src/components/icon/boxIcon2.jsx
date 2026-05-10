import Icon from "@mdi/react";

export default function BoxIcon2({icon, data}) {
    return (
        <div className="w-full h-full max-w-155 bg-linear-to-b from-secondary-default/60 from-20% to-secondary-default/5 rounded-lg flex flex-col justify-center items-center p-4 gap-4">
            <div className="w-16 aspect-square bg-secondary-default rounded-lg flex justify-center items-center">
                <Icon path={icon} size={2}></Icon>
            </div>
            <p>
                {data.description}
            </p>
            <strong className="p-2 border-2 border-dashed cursor-pointer">
                {data.value}
            </strong>
        </div>
    )
}
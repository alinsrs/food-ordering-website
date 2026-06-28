export default function CartLayout({children}) {
    return (
        <div className="w-full h-full flex flex-col justify-center items-center">
            <div className="w-8/10 max-w-480 grid grid-cols-4 gap-5 place-items-center h-full">
                <div className="w-full h-full col-span-3 bg-background-2 rounded-lg p-6 ">
                    {children}
                </div>

                <div className="w-full h-full bg-background-2 rounded-lg p-6">
                    cart summary
                </div>
            </div>
        </div>
    )
}
"use client";

export default function Tabs({ tabs, activeSlug, onChange }) {
    return (
        <div className="flex gap-2 overflow-x-auto pb-2">
            {tabs.map((tab) => (
                <button
                    key={tab.slug}
                    onClick={() => {
                        console.log("change", tab.slug)
                        onChange(tab.slug)
                    }}
                    className={`flex items-center gap-2 px-4 py-2 whitespace-nowrap transition border-b ${
                        activeSlug === tab.slug
                            ? "border-primary-default text-white"
                            : "text-text-6 hover:bg-background-4"
                    }`}
                >
                    <span>{tab.label}</span>
                </button>
            ))}
        </div>
    );
}

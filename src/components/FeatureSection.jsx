import React from 'react'
import { BoltIcon, ClockIcon, HomeIcon } from "@heroicons/react/24/solid";

const features = [
    {
        icon: BoltIcon,
        title: "90% Energy Savings",
        description:
            "Drastically reduce your electricity bills with our ultra-efficient design that uses a fraction of the power of traditional bulbs.",
    },
    {
        icon: ClockIcon,
        title: "50,000 Hour Life",
        description:
            "Forget changing bulbs constantly. Our premium LEDs are built to last over a decade with normal daily usage.",
    },
    {
        icon: HomeIcon,
        title: "Smart Home Ready",
        description:
            "Seamlessly integrates with your existing smart home ecosystem including Alexa, Google Home, and Apple HomeKit.",
    },
];

const FeatureSection = () => {
    return (
        <section className="bg-gray-50 py-16 px-4">
            <div className="mx-auto max-w-4xl text-center">
                {/* Title */}
                <h2 className="text-3xl font-bold text-gray-900">
                    Why Choose Visual Pixel?
                </h2>
                <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
                    Our LED technology is engineered to save you money while providing
                    superior, natural light quality for every room in your house.
                </p>

                {/* Cards */}
                <div className="mt-12 grid gap-8 md:grid-cols-3">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="rounded-xl bg-white p-8 shadow-sm transition hover:shadow-md"
                        >
                            <div className=" mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                                <item.icon className="h-7 w-7 text-blue-500" />
                            </div>
                            <h3 className="text-lg text-left font-semibold text-gray-900">
                                {item.title}
                            </h3>
                            <p className="mt-3 text-sm text-left text-gray-500">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FeatureSection

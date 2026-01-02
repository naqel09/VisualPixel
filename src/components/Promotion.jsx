import React from 'react'
import { assets } from '../assets/assets'

const Promotion = () => {
    return (
        <section className="px-4 py-16">
            <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 shadow-xl">
                <div className="grid md:grid-cols-2">
                    {/* LEFT CONTENT */}
                    <div className="p-10 text-white flex flex-col justify-center">
                        <h2 className="text-3xl font-semibold">
                            Set the perfect mood.
                        </h2>

                        <p className="mt-4 max-w-md text-slate-300">
                            Adjust color temperature from cozy warm white to focused cool
                            daylight with a single tap on your phone.
                        </p>

                        {/* Options */}
                        <div className="mt-8 space-y-4">
                            {/* Warm White */}
                            <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:bg-white/10 cursor-pointer">
                                <div className="h-10 w-10 rounded-full bg-yellow-200" />
                                <div>
                                    <p className="font-medium">Warm White</p>
                                    <p className="text-sm text-slate-400">
                                        2700K · Relaxing
                                    </p>
                                </div>
                            </div>

                            {/* Cool Daylight */}
                            <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:bg-white/10 cursor-pointer">
                                <div className="h-10 w-10 rounded-full bg-slate-100" />
                                <div>
                                    <p className="font-medium">Cool Daylight</p>
                                    <p className="text-sm text-slate-400">
                                        6500K · Focus
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="relative h-72 md:h-auto max-md:hidden">
                        <img
                            src={assets.promotion}
                            alt="Living room lighting"
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Promotion

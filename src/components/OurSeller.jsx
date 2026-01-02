import React from 'react'

const OurSeller = () => {
    return (
        <div className='my-5'>
            <h1 className="text-3xl font-semibold text-center mx-auto">Our Seller Blog</h1>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                Experience the difference with our most popular LED lighting solutions.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-8 pt-12">
                <div className="max-w-72 w-full hover:-translate-y-0.5 bg-slate-100 rounded-md shadow-sm transition duration-300">
                    <img className="rounded-t-xl" src="https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?w=1200&h=800&auto=format&fit=crop&q=60" alt="" />
                    <div className='px-3'>
                        <h3 className="text-base text-slate-900 font-medium mt-3">Color Psychology in UI: How to Choose the Right Palette</h3>
                        <p className="text-xs text-indigo-600 font-medium mt-1">UI/UX design</p>
                        <button className='bg-sky-500 text-white font-semibold w-full shadow-sm my-2 rounded-lg py-1 cursor-pointer hover:bg-sky-600'>View details</button>
                    </div>

                </div>
                <div className="max-w-72 w-full bg-slate-100 rounded-md shadow-sm hover:-translate-y-0.5 transition duration-300">
                    <img className="rounded-xl" src="https://images.unsplash.com/photo-1714974528646-ea024a3db7a7?w=1200&h=800&auto=format&fit=crop&q=60" alt="" />
                    <div className='px-3'>
                        <h3 className="text-base text-slate-900 font-medium mt-3">Color Psychology in UI: How to Choose the Right Palette</h3>
                        <p className="text-xs text-indigo-600 font-medium mt-1">UI/UX design</p>
                        <button className='bg-sky-500 text-white font-semibold w-full shadow-sm my-2 rounded-lg py-1 cursor-pointer hover:bg-sky-600'>View details</button>
                    </div>
                </div>
                <div className="max-w-72 w-full bg-slate-100 rounded-md shadow-sm hover:-translate-y-0.5 transition duration-300">
                    <img className="rounded-xl" src="https://images.unsplash.com/photo-1713947501966-34897f21162e?w=1200&h=800&auto=format&fit=crop&q=60" alt="" />
                    <div className='px-3'>
                        <h3 className="text-base text-slate-900 font-medium mt-3">Color Psychology in UI: How to Choose the Right Palette</h3>
                        <p className="text-xs text-indigo-600 font-medium mt-1">UI/UX design</p>
                        <button className='bg-sky-500 text-white font-semibold w-full shadow-sm my-2 rounded-lg py-1 cursor-pointer hover:bg-blue-600'>View details</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OurSeller

import React from 'react'
import { assets } from '../assets/assets'

const HeroSection = () => {
    return (
        <section className='flex flex-col max-md:gap-20 md:flex-row pb-20 items-center bg-slate-50 justify-between mt-1 px-4 md:px-16 lg:px-24 xl:px-32'>
            <div className='flex flex-col items-center md:items-start'>
                <div className="flex items-center gap-2 text-sm text-blue-800 bg-blue-400/10 border border-indigo-200 rounded-full px-4 py-1">
                    <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M1.613 8.2a.62.62 0 0 1-.553-.341.59.59 0 0 1 .076-.637l6.048-6.118a.31.31 0 0 1 .375-.069c.061.033.11.084.137.147a.3.3 0 0 1 .014.197L6.537 4.991a.59.59 0 0 0 .07.552.61.61 0 0 0 .504.257h4.276a.62.62 0 0 1 .553.341.59.59 0 0 1-.076.637l-6.048 6.119a.31.31 0 0 1-.375.067.295.295 0 0 1-.15-.344l1.172-3.61a.59.59 0 0 0-.07-.553.61.61 0 0 0-.504-.257z"
                            stroke="#1E4BAF" strokeMiterlimit="5.759" strokeLinecap="round" />
                    </svg>
                    <span>Responded to 99% applicants</span>
                </div>
                
                <h1 className="text-center md:text-left text-5xl leading-[68px] md:text-7xl md:leading-[84px] font-bold  max-w-md text-black">
                    Illuminate Your World <span className='text-sky-500'>Intelligently</span>
                </h1>
                <p className="text-center md:text-left text-sm text-gray-400 max-w-lg mt-2">
                    Unlock smarter workflows with AI tools designed to boost productivity, simplify tasks and help you do more with less effort.
                </p>
                <div className="flex items-center gap-4 my-8 text-sm">
                    <button className="bg-sky-500  hover:bg-sky-600 text-white active:scale-95 rounded-md px-7 h-11 cursor-pointer">
                        Shop Collection
                    </button>
                    <button className="flex items-center gap-2 border border-slate-300 active:scale-95 hover:bg-gray-500/10 transition text-black rounded-md px-6 h-11 cursor-pointer">
                        Learn More
                    </button>
                </div>
                <div className='flex flex-wrap items-center justify-center p-1.5 rounded-full border border-slate-600 text-white text-xs'>
                    <div className='flex items-center'>
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW-2b8hXzavJm7hlvz32GseorQIOsodg74vnNBtMSeJTz2lSXhiu4WCNgYbuu-ttyK1I0M_fcbTJOPYN2hmXjbUmHmWRdvKapY_7fu1AElcTzyUYdyMvFST0cejnlLSsgRpAAfBmUWcZlYpJQ4pYOfijXoP_HA6RvevT21RljUEo1EdGm94Za_6Mag4059dAMZVRFhjp6Uxq3qmPny5SVvvNszlYptiuQoLDJaGWmPJwJudbhNu03HJ5bdNtA_Wvbg_EXgTe7AEoQY" alt="" className='size-7 rounded-full border-3 border-white' />
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW-2b8hXzavJm7hlvz32GseorQIOsodg74vnNBtMSeJTz2lSXhiu4WCNgYbuu-ttyK1I0M_fcbTJOPYN2hmXjbUmHmWRdvKapY_7fu1AElcTzyUYdyMvFST0cejnlLSsgRpAAfBmUWcZlYpJQ4pYOfijXoP_HA6RvevT21RljUEo1EdGm94Za_6Mag4059dAMZVRFhjp6Uxq3qmPny5SVvvNszlYptiuQoLDJaGWmPJwJudbhNu03HJ5bdNtA_Wvbg_EXgTe7AEoQY" alt="" className='size-7 rounded-full border-3 border-white -translate-x-2' />
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW-2b8hXzavJm7hlvz32GseorQIOsodg74vnNBtMSeJTz2lSXhiu4WCNgYbuu-ttyK1I0M_fcbTJOPYN2hmXjbUmHmWRdvKapY_7fu1AElcTzyUYdyMvFST0cejnlLSsgRpAAfBmUWcZlYpJQ4pYOfijXoP_HA6RvevT21RljUEo1EdGm94Za_6Mag4059dAMZVRFhjp6Uxq3qmPny5SVvvNszlYptiuQoLDJaGWmPJwJudbhNu03HJ5bdNtA_Wvbg_EXgTe7AEoQY" alt="" className='size-7 rounded-full border-3 border-white -translate-x-4' />
                    </div>
                    <p className='-translate-x-2 text-gray-400'>Join community of 1m+ founders</p>
                </div>
            </div>
            <img src={assets.lampu} alt="" className='max-w-xs max-md:hidden sm:max-w-sm lg:max-w-md transition-all duration-300 rounded-lg' />
        </section>
    )
}

export default HeroSection

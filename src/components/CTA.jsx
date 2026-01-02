import React from 'react'

const CTA = () => {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-900 px-10 py-12 shadow-xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          
          {/* LEFT CONTENT */}
          <div className="max-w-xl text-white">
            <h2 className="text-3xl font-semibold leading-tight">
              Ready to upgrade your home?
            </h2>
            <p className="mt-3 text-slate-300">
              Join thousands of happy customers and switch to the smarter,
              brighter way to live.
            </p>
          </div>

          {/* RIGHT BUTTONS */}
          <div className="flex gap-4">
            <button className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 cursor-pointer">
              Shop Now
            </button>
            <button className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 cursor-pointer">
              Contact Sales
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default CTA

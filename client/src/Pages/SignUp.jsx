import React from 'react'

export const SignUp = () => {
    return (
        <>
            <header className="bg-slate-50 border-b border-slate-200">
                <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
                    <div className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary" data-icon="analytics">analytics</span>
                        SIWES Track
                    </div>
                    <div className="hidden md:flex gap-6 items-center">
                        <span className="text-slate-500 font-sans antialiased text-sm font-medium">Help</span>
                    </div>
                </div>
            </header>
            <main className="min-h-[calc(100vh-160px)] flex items-center justify-center py-12 px-6">
                <div className="w-full max-w-5xl bg-surface-container-lowest grid md:grid-cols-2 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                    <div className="hidden md:flex flex-col justify-between p-12 bg-primary-container relative overflow-hidden">
                        <div className="relative z-10">
                            <h1 className="font-h1 text-h1 text-white mb-6">Master Your Industrial Experience.</h1>
                            <p className="font-body-lg text-body-lg text-slate-300">Join the next generation of professional trainees using the SIWES Track system to bridge the gap between academic learning and industrial practice.</p>
                        </div>
                        <div className="relative z-10 mt-12">
                            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
                                <span className="material-symbols-outlined text-tertiary-fixed text-4xl" data-icon="verified_user">verified_user</span>
                                <div>
                                    <p className="text-white font-semibold">Institutional Trust</p>
                                    <p className="text-slate-400 text-sm">Verified by top engineering faculties and industrial foremen across the country.</p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute inset-0 z-0 opacity-20">
                            <img alt="Industrial automation and factory machines in a clean, modern manufacturing facility" className="w-full h-full object-cover grayscale" data-alt="Modern clean industrial facility with precision machinery and cool blue lighting, high-tech engineering environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPSw5jbzMDzC4MLJbP_DiaY2JpQa7kJhGDdNm-b9sIpXkt6NAy66PxYNMOp5uIwMs2pphj_EUC4LBsIkWC_uL6HeNv7Q8vsc4JT5YIkJkzO6K7obMnfHw4NmzbxI4c11jw2dus6znICMyjtMElI5kTvriintx1lF8PiBqGheGxSCpB-TqqQvsNkeDRH_ygrji8mGwgKcwMKIutxXwcqx1gkT63itDNDh0eGOZVsaXO-iffvKdC0kq6dw0HSUC8wCACDcnmHst909k" />
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-container to-transparent"></div>
                        </div>
                    </div>
                    <div className="p-8 md:p-12">
                        <div className="mb-8">
                            <h2 className="font-h2 text-h2 text-on-surface mb-2">Create Account</h2>
                            <p className="font-body-md text-on-surface-variant">Enter your academic and professional details to begin your logbook tracking.</p>
                        </div>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block font-label-md text-label-md text-on-surface-variant">Full Name</label>
                                    <input className="w-full px-4 py-3 bg-surface-container-low border border-slate-200 rounded focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" placeholder="John Doe" type="text" />
                                </div>
                                <div className="space-y-2">
                                    <label className="block font-label-md text-label-md text-on-surface-variant">Matric Number</label>
                                    <input className="w-full px-4 py-3 bg-surface-container-low border border-slate-200 rounded focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" placeholder="ENG/15/0001" type="text" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="block font-label-md text-label-md text-on-surface-variant">Institution</label>
                                <select className="w-full px-4 py-3 bg-surface-container-low border border-slate-200 rounded focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none appearance-none">
                                    <option value="">Select your Institution</option>
                                    <option value="unilag">University of Lagos</option>
                                    <option value="ui">University of Ibadan</option>
                                    <option value="futa">Federal University of Technology, Akure</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="block font-label-md text-label-md text-on-surface-variant">Department</label>
                                <input className="w-full px-4 py-3 bg-surface-container-low border border-slate-200 rounded focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" placeholder="Mechanical Engineering" type="text" />
                            </div>
                            <div className="space-y-2">
                                <label className="block font-label-md text-label-md text-on-surface-variant">Email Address</label>
                                <input className="w-full px-4 py-3 bg-surface-container-low border border-slate-200 rounded focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" placeholder="student@institution.edu" type="email" />
                            </div>
                            <div className="space-y-2">
                                <label className="block font-label-md text-label-md text-on-surface-variant">Password</label>
                                <div className="relative">
                                    <input className="w-full px-4 py-3 bg-surface-container-low border border-slate-200 rounded focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" placeholder="••••••••" type="password" />
                                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline cursor-pointer" data-icon="visibility">visibility</span>
                                </div>
                                <p className="text-[10px] text-on-surface-variant">Must be at least 8 characters with one special character.</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <input className="w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary" id="terms" type="checkbox" />
                                <label className="text-xs text-on-surface-variant" for="terms">I agree to the <a className="text-primary font-semibold underline" href="#">Terms of Service</a> and <a className="text-primary font-semibold underline" href="#">Privacy Policy</a>.</label>
                            </div>
                            <button className="w-full py-4 bg-primary text-white font-semibold rounded hover:bg-slate-800 transition-colors flex items-center justify-center gap-2" type="submit">
                                Create Account
                                <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
                            </button>
                            <div className="text-center pt-4">
                                <p className="font-body-sm text-body-sm text-on-surface-variant">
                                    Already have an account?
                                    <a className="text-primary font-bold hover:underline transition-all" href="#">Sign In</a>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            <footer className="bg-slate-50 border-t border-slate-200">
                <div className="w-full py-12 px-6 flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        SIWES Track
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 font-sans text-xs font-normal">
                        © 2024 SIWES Tracking System. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a className="text-slate-500 dark:text-slate-400 font-sans text-xs font-normal hover:text-slate-800 transition-all duration-200" href="#">Privacy Policy</a>
                        <a className="text-slate-500 dark:text-slate-400 font-sans text-xs font-normal hover:text-slate-800 transition-all duration-200" href="#">Terms of Service</a>
                        <a className="text-slate-500 dark:text-slate-400 font-sans text-xs font-normal hover:text-slate-800 transition-all duration-200" href="#">Help Center</a>
                    </div>
                </div>
            </footer>
    </>
  )
}

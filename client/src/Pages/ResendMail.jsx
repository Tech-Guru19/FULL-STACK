import React from 'react'

export const ResendMail = () => {
    return (
        <>
            <header className="bg-slate-50 dark:bg-slate-950 docked full-width top-0 border-b border-slate-200 dark:border-slate-800 flat no shadows sticky z-50">
                <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary" data-icon="shield_with_heart">shield_with_heart</span>
                        <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">SIWES Track</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <a className="font-sans antialiased text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" href="#">Help</a>
                        <a className="font-sans antialiased text-sm font-medium tracking-tight text-slate-900 dark:text-white font-semibold active:opacity-80 transition-opacity px-4 py-2 bg-slate-900 text-white rounded-lg" href="#">Sign In</a>
                    </div>
                </div>
            </header>
            <main className="min-h-[calc(100vh-140px)] flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-md">
                    <div className="bg-surface-container-lowest border border-slate-200 rounded-xl p-8 md:p-10 shadow-sm relative overflow-hidden">
                        <div className="absolute -top-24 -right-24 w-48 h-48 bg-secondary-container opacity-20 rounded-full blur-3xl"></div>
                        <div className="relative z-10 text-center mb-8">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-container mb-6">
                                <span className="material-symbols-outlined text-primary text-3xl" data-icon="mark_email_unread">mark_email_unread</span>
                            </div>
                            <h1 className="font-h1 text-h1 text-on-surface mb-2">Verify email</h1>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                                Enter the email address associated with your SIWES account and we'll resend the verification link.
                            </p>
                        </div>
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="block font-label-md text-label-md text-on-surface uppercase tracking-wider" for="email">
                                    Institutional Email
                                </label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <span className="material-symbols-outlined text-outline text-xl" data-icon="mail">mail</span>
                                    </span>
                                    <input className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-container/20 focus:border-primary transition-all text-body-md" id="email" name="email" placeholder="name@university.edu" required="" type="email" />
                                </div>
                                <p className="font-label-sm text-label-sm text-outline">
                                    Check your spam folder if you still don't see it.
                                </p>
                            </div>
                            <button className="w-full py-4 bg-primary text-white font-label-md rounded-lg hover:bg-slate-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group" type="submit">
                                <span>Resend Link</span>
                                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
                            </button>
                        </form>
                        <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                            <div className="flex items-center justify-center gap-2 text-on-tertiary-container bg-tertiary-fixed/20 p-4 rounded-lg">
                                <span className="material-symbols-outlined text-xl" data-icon="check_circle" data-weight="fill">check_circle</span>
                                <p className="font-body-sm text-body-sm font-medium">Link resent successfully to your inbox.</p>
                            </div>
                        </div>
                        <div className="mt-8 text-center">
                            <a className="inline-flex items-center gap-1 font-label-md text-label-md text-outline hover:text-primary transition-colors" href="#">
                                <span className="material-symbols-outlined text-lg" data-icon="arrow_back">arrow_back</span>
                                Back to Login
                            </a>
                        </div>
                    </div>
                    <div className="mt-8 rounded-xl overflow-hidden border border-slate-200 h-24 relative">
                        <img alt="abstract gradient" className="w-full h-full object-cover opacity-60" data-alt="smooth gradient flowing from professional slate blue to soft lavender with subtle grain texture and industrial geometry patterns" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbMoJLJpAtM-r3o8iRAuIQUtF2SoWQmhWGCooFaFIBPMSntquifhYcv0J30gCumBYzx5fGAm_COZKut3rqG3ZG0wWKy9k9JBfzmsOLi7phb_h19PWBPSQ7mv_OdNV7CbM6I2XYyi3Khtht6QJCpGuh45TVG_5bKNKrnT-5BwZ9turO3_r913dYI75jVG85B-lSd4d8aPjW_3vIiMh_fbtYY7N18GYzIQXyKj_ukF-ydLqM_VRFxcK3h7QahDin1lcXAuLmsW_Knq8" />
                        <div className="absolute inset-0 flex items-center justify-center p-4">
                            <p className="text-xs text-on-surface-variant font-medium text-center uppercase tracking-widest">Secure Verification Portal</p>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="bg-slate-50 dark:bg-slate-950 full-width border-t border-slate-200 dark:border-slate-800 flat no shadows">
                <div className="w-full py-12 px-6 flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto">
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">SIWES Track</span>
                        <p className="font-sans text-xs font-normal text-slate-600 dark:text-slate-400">© 2024 SIWES Tracking System. All rights reserved.</p>
                    </div>
                    <div className="flex items-center gap-8">
                        <a className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-200" href="#">Privacy Policy</a>
                        <a className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-200" href="#">Terms of Service</a>
                        <a className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-200" href="#">Help Center</a>
                    </div>
                </div>
            </footer>
        </>
    )
}

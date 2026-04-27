import React from 'react'

export const VerifyMail = () => {
    return (
        <>
            <header className="bg-slate-50 border-b border-slate-200 docked full-width top-0 sticky z-50">
                <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
                    <div className="text-lg font-bold text-slate-900 tracking-tight">SIWES Track</div>
                    <div className="flex items-center gap-6">
                        <nav className="hidden md:flex items-center gap-6">
                            <span className="font-sans antialiased text-sm font-medium tracking-tight text-slate-500 hover:text-slate-900 transition-colors cursor-pointer">Help</span>
                        </nav>
                    </div>
                </div>
            </header>
            <main className="flex-grow flex items-center justify-center px-gutter py-stack-lg">
                <div className="max-w-md w-full">
                    <div className="bg-surface-container-lowest border border-slate-200 rounded-lg p-stack-lg relative overflow-hidden">
                        <div className="flex justify-center mb-stack-lg">
                            <div className="w-24 h-24 bg-surface-container-high rounded-full flex items-center justify-center text-primary relative">
                                <span className="material-symbols-outlined text-[48px]" >security</span>
                                <div className="absolute inset-0 rounded-full border-4 border-primary/10 animate-pulse"></div>
                            </div>
                        </div>
                        <div className="text-center space-y-stack-sm">
                            <h1 className="font-h2 text-h2 text-on-surface">Verify your account</h1>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                                Enter the 6-digit code we sent to <span className="font-semibold text-on-surface">j.doe@university.edu.ng</span> to complete your registration.
                            </p>
                        </div>
                        <div className="mt-stack-lg space-y-stack-md">
                            <div className="flex justify-between gap-2 md:gap-3" id="otp-container">
                                <input className="otp-input w-full aspect-square text-center text-xl font-bold border-2 border-slate-200 rounded-lg focus:border-primary focus:ring-0 transition-all bg-white" maxlength="1" placeholder="•" type="number" />
                                <input className="otp-input w-full aspect-square text-center text-xl font-bold border-2 border-slate-200 rounded-lg focus:border-primary focus:ring-0 transition-all bg-white" maxlength="1" placeholder="•" type="number" />
                                <input className="otp-input w-full aspect-square text-center text-xl font-bold border-2 border-slate-200 rounded-lg focus:border-primary focus:ring-0 transition-all bg-white" maxlength="1" placeholder="•" type="number" />
                                <input className="otp-input w-full aspect-square text-center text-xl font-bold border-2 border-slate-200 rounded-lg focus:border-primary focus:ring-0 transition-all bg-white" maxlength="1" placeholder="•" type="number" />
                                <input className="otp-input w-full aspect-square text-center text-xl font-bold border-2 border-slate-200 rounded-lg focus:border-primary focus:ring-0 transition-all bg-white" maxlength="1" placeholder="•" type="number" />
                                <input className="otp-input w-full aspect-square text-center text-xl font-bold border-2 border-slate-200 rounded-lg focus:border-primary focus:ring-0 transition-all bg-white" maxlength="1" placeholder="•" type="number" />
                            </div>
                            <button className="w-full py-3 bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:opacity-90 active:opacity-80 transition-all flex justify-center items-center gap-2">
                                Verify &amp; Proceed
                                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                            </button>
                            <div className="flex flex-col items-center gap-stack-sm pt-stack-sm border-t border-slate-100">
                                <p className="font-body-sm text-body-sm text-on-surface-variant">Didn't receive the OTP?</p>
                                <button className="text-primary font-label-md text-label-md hover:underline transition-all">
                                    Resend OTP
                                </button>
                            </div>
                        </div>
                        <div className="mt-stack-lg flex items-center justify-center gap-2 text-slate-400">
                            <span className="material-symbols-outlined text-[16px]">verified_user</span>
                            <span className="font-label-sm text-label-sm">Secure Industrial Placement Tracking</span>
                        </div>
                    </div>
                    <div className="mt-stack-lg grid grid-cols-2 gap-4">
                        <div className="bg-surface-container-low p-4 rounded-lg border border-slate-200/50">
                            <span className="material-symbols-outlined text-primary mb-2">fact_check</span>
                            <h4 className="font-label-md text-label-md text-on-surface">Step 1</h4>
                            <p className="font-body-sm text-body-sm text-on-surface-variant">Confirm identity via your institution email.</p>
                        </div>
                        <div className="bg-surface-container-low p-4 rounded-lg border border-slate-200/50">
                            <span className="material-symbols-outlined text-primary mb-2">engineering</span>
                            <h4 className="font-label-md text-label-md text-on-surface">Step 2</h4>
                            <p className="font-body-sm text-body-sm text-on-surface-variant">Complete your industrial profile setup.</p>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="bg-slate-50 border-t border-slate-200 full-width">
                <div className="w-full py-12 px-6 flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto">
                    <div className="text-sm font-semibold text-slate-900">SIWES Tracking System</div>
                    <div className="flex flex-wrap justify-center gap-6">
                        <a className="font-sans text-xs font-normal text-slate-500 hover:text-slate-800 transition-all duration-200" href="#">Privacy Policy</a>
                        <a className="font-sans text-xs font-normal text-slate-500 hover:text-slate-800 transition-all duration-200" href="#">Terms of Service</a>
                        <a className="font-sans text-xs font-normal text-slate-500 hover:text-slate-800 transition-all duration-200" href="#">Help Center</a>
                    </div>
                    <div className="font-sans text-xs font-normal text-slate-600">© 2024 SIWES Tracking System. All rights reserved.</div>
                </div>
            </footer>
            <div className="fixed bottom-0 right-0 -z-10 opacity-5 pointer-events-none p-10">
                <img alt="Technical blueprint" className="w-96 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxAM-IBjx4cYHE-mFAhhT6NXwu2Laz5ia3rWNoXoFxb8RhucbcW1OhwtRiCetLiqxq1e5Rmz1GBPDWYogbG_h6dpLhfPkZo1Wjub0kfktqEeaIwySLyELkaDFFpXLVaEp2lls68-BA5Fo_zdjMwrwmfzGTgqNSCDKzfTr19Qfx4SNdbMCB6d4gmU5xZeY8odsVgC5jixniySYSzWpQYaX96XjiXzoUeZZgS_ck9L526Oqh4VZK9M4VOonje9QpUpX_bVmLb9qgm9U" />
            </div>
        </>
    )
}

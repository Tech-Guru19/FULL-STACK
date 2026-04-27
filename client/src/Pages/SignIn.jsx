import React from 'react'

export const SignIn = () => {
    return (
        <>
            <header className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
                <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
                    <div className="text-lg font-bold text-slate-900 dark:text-white tracking-tight font-h3">
                        SIWES Track
                    </div>
                    <div className="flex items-center gap-6">
                        <nav className="hidden md:flex items-center gap-6">
                            <a className="font-sans antialiased text-sm font-medium tracking-tight text-slate-900 dark:text-white font-semibold transition-opacity active:opacity-80" href="#">Sign In</a>
                            <a className="font-sans antialiased text-sm font-medium tracking-tight text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" href="#">Help</a>
                        </nav>
                        <button className="material-symbols-outlined text-on-surface-variant md:hidden">menu</button>
                    </div>
                </div>
            </header>
            <main className="flex-grow flex items-center justify-center p-gutter">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter w-full max-w-container-max items-center">
                    <div className="hidden lg:flex lg:col-span-7 flex-col gap-stack-lg pr-12">
                        <div className="space-y-stack-md">
                            <span className="inline-flex items-center px-stack-sm py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase tracking-wider">
                                Institutional Grade
                            </span>
                            <h1 className="font-h1 text-h1 text-on-surface max-w-md">
                                Digital verification for technical excellence.
                            </h1>
                            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                                Access your SIWES dashboard to manage logbooks, verify industrial training milestones, and track student progress with precision.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-stack-md mt-stack-lg">
                            <div className="p-stack-md bg-surface-container rounded-lg border border-outline-variant/30">
                                <span className="material-symbols-outlined text-primary mb-stack-sm">verified_user</span>
                                <h3 className="font-label-md text-label-md text-on-surface">Secure Access</h3>
                                <p className="font-body-sm text-body-sm text-on-surface-variant">Encrypted institutional authentication.</p>
                            </div>
                            <div className="p-stack-md bg-surface-container rounded-lg border border-outline-variant/30">
                                <span className="material-symbols-outlined text-primary mb-stack-sm">monitoring</span>
                                <h3 className="font-label-md text-label-md text-on-surface">Real-time Sync</h3>
                                <p className="font-body-sm text-body-sm text-on-surface-variant">Instant logbook synchronization.</p>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-5 flex justify-center lg:justify-end">
                        <div className="w-full max-w-md bg-surface-container-lowest border border-slate-200 rounded-xl p-stack-lg shadow-sm">
                            <div className="mb-stack-lg">
                                <h2 className="font-h2 text-h2 text-on-surface mb-stack-sm">Sign In</h2>
                                <p className="font-body-sm text-body-sm text-on-surface-variant">Enter your credentials to access the tracking system.</p>
                            </div>
                            <form action="#" className="space-y-stack-md">
                                <div className="space-y-unit">
                                    <label className="font-label-md text-label-md text-on-surface block" for="email">Institutional Email</label>
                                    <input className="w-full px-stack-md py-stack-sm bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md outline-none" id="email" name="email" placeholder="name@university.edu" type="email" />
                                </div>
                                <div className="space-y-unit">
                                    <div className="flex justify-between items-center">
                                        <label className="font-label-md text-label-md text-on-surface block" for="password">Password</label>
                                        <a className="font-label-sm text-label-sm text-primary hover:underline transition-all" href="#">Forgot Password?</a>
                                    </div>
                                    <div className="relative">
                                        <input className="w-full px-stack-md py-stack-sm bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md outline-none pr-10" id="password" name="password" placeholder="••••••••" type="password" />
                                        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant" type="button">
                                            <span className="material-symbols-outlined text-[20px]">visibility</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center gap-stack-sm py-unit">
                                    <input className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary" id="remember" type="checkbox" />
                                    <label className="font-body-sm text-body-sm text-on-surface-variant" for="remember">Keep me signed in for 30 days</label>
                                </div>
                                <button className="w-full bg-slate-900 text-white font-label-md text-label-md py-stack-md rounded-lg hover:bg-slate-800 transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-stack-sm" type="submit">
                                    Sign In
                                    <span className="material-symbols-outlined text-[18px]">login</span>
                                </button>
                            </form>
                            <div className="mt-stack-lg pt-stack-lg border-t border-slate-100 text-center">
                                <p className="font-body-sm text-body-sm text-on-surface-variant">
                                    New to SIWES Track?
                                    <a className="text-primary font-semibold hover:underline" href="#">Create an account</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
                <div className="w-full py-12 px-6 flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto">
                    <div className="flex flex-col gap-unit">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white font-label-md">SIWES Track</span>
                        <p className="font-sans text-xs font-normal text-slate-600 dark:text-slate-400">© 2024 SIWES Tracking System. All rights reserved.</p>
                    </div>
                    <nav className="flex gap-6">
                        <a className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-200" href="#">Privacy Policy</a>
                        <a className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-200" href="#">Terms of Service</a>
                        <a className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-200" href="#">Help Center</a>
                    </nav>
                </div>
            </footer>
        </>
    )
}

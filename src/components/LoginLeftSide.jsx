import logo from "../assets/workpro360-logo.png"

const LoginLeftSide = () => {
    return (
        <div className="relative h-full w-full overflow-hidden bg-slate-950">
            <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-slate-950 to-indigo-950" />

            <div className="absolute inset-x-0 top-0 h-96 bg-linear-to-b from-indigo-500/20 via-blue-500/8 to-transparent" />

            <div className="absolute left-1/4 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="absolute right-0 top-0 h-72 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

            <div className="absolute bottom-0 left-0 h-64 w-96 rounded-full bg-emerald-500/5 blur-3xl" />

            <div
                className="absolute inset-0 opacity-[0.025]"
                style={{
                    backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }}
            />

            <div className="relative z-10 flex h-full w-full flex-col px-8 py-8 sm:px-10 lg:px-14 lg:py-10 xl:px-20">
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center">
                        <img
                            src={logo}
                            alt="WorkPro360"
                            className="h-12 w-12 object-contain drop-shadow-[0_0_18px_rgba(59,130,246,0.35)]"
                        />
                    </div>

                    <div>
                        <p className="text-lg font-semibold tracking-tight text-white">
                            WorkPro360
                        </p>

                        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                            Employee Management
                        </p>
                    </div>
                </div>

                <div className="flex flex-1 items-center">
                    <div className="w-full max-w-2xl">
                        <div className="mb-5 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />

                            <span className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
                                Workforce Management
                            </span>
                        </div>

                        <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-5xl xl:text-[56px]">
                            Manage your
                            <br />
                            workforce with
                            <br />
                            <span className="bg-linear-to-r from-blue-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                                confidence.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400 lg:text-base">
                            WorkPro360 brings employee management, attendance,
                            leave and payroll together in one simple and
                            centralized platform.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-8">
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 shrink-0 rounded-full bg-blue-400" />

                                    <span className="text-sm font-medium text-slate-300">
                                        Employee Management
                                    </span>
                                </div>

                                <p className="mt-1 pl-4 text-xs text-slate-600">
                                    Manage your people
                                </p>
                            </div>

                            <div className="hidden h-8 w-px bg-white/10 sm:block" />

                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />

                                    <span className="text-sm font-medium text-slate-300">
                                        Workforce Operations
                                    </span>
                                </div>

                                <p className="mt-1 pl-4 text-xs text-slate-600">
                                    Simplify everyday work
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-5">
                    <p className="text-[11px] text-slate-600">
                        Simple. Secure. Connected.
                    </p>

                    <p className="text-[11px] text-slate-600">
                        © 2026 WorkPro360
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LoginLeftSide
import LoginLeftSide from "../components/LoginLeftSide"
import { FaUserShield, FaUsers, FaArrowRight } from "react-icons/fa"
import { Link } from "react-router-dom"

const LoginLanding = () => {
    const portalOptions = [
        {
            to: "/login/admin",
            title: "Admin Portal",
            description: "Manage employees, departments, payroll, and system configurations.",
            icon: FaUserShield,
        },
        {
            to: "/login/employee",
            title: "Employee Portal",
            description: "View your profile, track attendance, request time off, and access payslips.",
            icon: FaUsers,
        },
    ]

    return (
        <div className="h-screen w-full flex overflow-hidden bg-white">
            <section className="hidden md:block w-1/2 h-screen overflow-hidden">
                <LoginLeftSide />
            </section>

            <main className="w-full md:w-1/2 h-screen flex items-center justify-center px-6 sm:px-10 lg:px-16 overflow-hidden">
                <div className="w-full max-w-xl">
                    <div className="mb-10">
                        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900">
                            Welcome Back
                        </h1>

                        <p className="mt-3 max-w-md text-sm sm:text-base text-slate-500">
                            Select your portal to securely access the system.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {portalOptions.map((portal) => {
                            const Icon = portal.icon

                            return (
                                <Link
                                    key={portal.to}
                                    to={portal.to}
                                    className="group flex w-full items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#24578A] hover:bg-white hover:shadow-lg hover:shadow-slate-200/50"
                                >
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-white text-[#4F46E5] shadow-sm transition-all duration-300 group-hover:border-[#16365C] group-hover:bg-[#071A33] group-hover:text-[#38BDF8]">
                                        <Icon className="h-6 w-6" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h2 className="text-lg font-medium text-slate-800 transition-colors duration-300 group-hover:text-[#071A33]">
                                            {portal.title}
                                        </h2>

                                        <p className="mt-1 text-sm leading-6 text-slate-500">
                                            {portal.description}
                                        </p>
                                    </div>

                                    <FaArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#24578A]" />
                                </Link>
                            )
                        })}
                    </div>

                    <p className="mt-10 text-center text-xs text-slate-400">
                        Secure Employee Management System
                    </p>
                </div>
            </main>
        </div>
    )
}

export default LoginLanding
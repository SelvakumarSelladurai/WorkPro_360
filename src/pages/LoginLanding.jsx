import LoginLeftSide from "../components/LoginLeftSide";
import { FaUserShield, FaUsers, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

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
    ];

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white">
            <LoginLeftSide />

            <main className="w-full md:w-1/2 min-h-screen flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
                <div className="w-full max-w-md">
                    <div className="mb-10 text-center md:text-left">
                        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900">Welcome Back</h1>
                        <p className="mt-3 text-sm sm:text-base text-slate-500">Select your portal to securely access the system.</p>
                    </div>

                    <div className="space-y-4">
                        {portalOptions.map((portal) => {
                            const Icon = portal.icon;

                            return (
                                <Link key={portal.to} to={portal.to} className="group flex items-center gap-4 w-full rounded-xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-sm">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h2 className="text-base font-semibold text-slate-800 transition-colors duration-300 group-hover:text-indigo-600">{portal.title}</h2>
                                        <p className="mt-1 text-sm leading-5 text-slate-500">{portal.description}</p>
                                    </div>

                                    <FaArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-indigo-600" />
                                </Link>
                            );
                        })}
                    </div>

                    <div className="mt-10 text-center md:text-left">
                        <p className="text-xs text-slate-400">Secure Employee Management System</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LoginLanding;
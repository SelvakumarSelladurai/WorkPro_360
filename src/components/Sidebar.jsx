import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { dummyProfileData } from "../assets/assets"
import { IoMenu } from "react-icons/io5";
import { IoMdClose, IoMdPaper } from "react-icons/io"
import { FaRegUser, FaArrowRight, FaCalendarAlt, FaCommentDollar } from "react-icons/fa"
import { FaGear } from "react-icons/fa6"
import { LuLayoutDashboard, LuLogOut } from "react-icons/lu"

const Sidebar = () => {
    const { pathname } = useLocation()
    const [userName, setUserName] = useState("")
    const [mobileOpen, setMobileOpen] = useState(false)

    const role = "ADMIN"

    useEffect(() => {
        if (dummyProfileData) {
            setUserName(`${dummyProfileData.firstName} ${dummyProfileData.lastName}`)
        }
    }, [])

    useEffect(() => {
        setMobileOpen(false)
    }, [pathname])

    const navItems = [
        {
            name: "Dashboard",
            href: "/dashboard",
            icon: LuLayoutDashboard,
        },
        ...(role === "ADMIN"
            ? [
                {
                    name: "Employees",
                    href: "/employees",
                    icon: FaRegUser,
                },
            ]
            : []),
        {
            name: "Attendance",
            href: "/attendance",
            icon: FaCalendarAlt,
        },
        {
            name: "Leave",
            href: "/leave",
            icon: IoMdPaper,
        },
        {
            name: "Payslips",
            href: "/payslips",
            icon: FaCommentDollar,
        },
        {
            name: "Settings",
            href: "/settings",
            icon: FaGear,
        },
    ]

    const handleLogout = () => {
        window.location.href = "/login"
    }

    const sidebarContent = (
        <>
            <div className="px-5 pt-6 pb-5 border-b border-white/10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-indigo-500 flex items-center justify-center">
                            <FaRegUser className="text-white w-4 h-4" />
                        </div>

                        <div>
                            <p className="font-semibold text-[13px] text-white tracking-wide">
                                Employee MS
                            </p>

                            <p className="text-[11px] text-slate-500 font-medium">
                                Management System
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileOpen(false)}
                        className="lg:hidden text-slate-400 hover:text-white p-1 transition-colors"
                    >
                        <IoMdClose size={20} />
                    </button>
                </div>
            </div>

            {userName && (
                <div className="mx-3 mt-5 mb-1 p-3 rounded-lg bg-white/5 border border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center ring-1 ring-white/10 shrink-0">
                            <span className="text-slate-300 text-xs font-semibold">
                                {userName.charAt(0).toUpperCase()}
                            </span>
                        </div>

                        <div className="min-w-0">
                            <p className="text-[13px] font-medium text-slate-200 truncate">
                                {userName}
                            </p>

                            <p className="text-[11px] text-slate-500 truncate">
                                {role === "ADMIN" ? "Administrator" : "Employee"}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <div className="px-5 pt-5 pb-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                    Navigation
                </p>
            </div>

            <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive =
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`)

                    const Icon = item.icon

                    return (
                        <Link
                            key={item.name}
                            to={item.href}
                            className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-md text-[13px] font-medium transition-all duration-150 ${isActive
                                ? "bg-indigo-500/15 text-indigo-300"
                                : "text-slate-300 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            {isActive && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.75 h-5 rounded-r-full bg-indigo-500" />
                            )}

                            <Icon
                                className={`w-4.25 h-4.25 shrink-0 transition-colors ${isActive
                                    ? "text-indigo-300"
                                    : "text-slate-400 group-hover:text-slate-300"
                                    }`}
                            />

                            <span className="flex-1">
                                {item.name}
                            </span>

                            {isActive && (
                                <FaArrowRight className="w-3 h-3 text-indigo-300" />
                            )}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-3 border-t border-white/10">
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-[13px] font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-150"
                >
                    <LuLogOut className="w-4.25 h-4.25" />

                    <span>
                        Log out
                    </span>
                </button>
            </div>
        </>
    )

    return (
        <>
            <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2.5 bg-slate-900 text-white rounded-lg shadow-lg border border-white/10"
            >
                <IoMenu size={20} />
            </button>

            {mobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside className="hidden lg:flex flex-col h-screen w-64 bg-linear-to-b from-slate-900 via-slate-900 to-slate-950 text-white shrink-0 border-r border-white/10">
                {sidebarContent}
            </aside>

            <aside
                className={`lg:hidden fixed inset-y-0 left-0 w-72 bg-linear-to-b from-slate-900 via-slate-900 to-slate-950 text-white z-50 flex flex-col transform transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {sidebarContent}
            </aside>
        </>
    )
}

export default Sidebar
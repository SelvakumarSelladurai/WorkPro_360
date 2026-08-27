import { Link } from "react-router-dom"
import { FaCalendarAlt, FaBuilding, FaArrowRight } from "react-icons/fa"
import { SlCalender } from "react-icons/sl"
import { FiFileText } from "react-icons/fi"

const AdminDashboard = ({ data }) => {
    const admin = data?.employee

    const stats = [
        {
            icon: FaCalendarAlt,
            value: data?.totalEmployees ?? 0,
            title: "Total Employees",
            description: "Active employees",
        },
        {
            icon: FaBuilding,
            value: data?.totalDepartments ?? 0,
            title: "Departments",
            description: "Organization units",
        },
        {
            icon: SlCalender,
            value: data?.todayAttendance ?? 0,
            title: "Today's Attendance",
            description: "Checked in today",
        },
        {
            icon: FiFileText,
            value: data?.pendingLeaves ?? 0,
            title: "Pending Leaves",
            description: "Awaiting approval",
        },
    ]

    const quickActions = [
        {
            to: "/employees",
            label: "Manage Employees",
            primary: true,
        },
        {
            to: "/attendance",
            label: "View Attendance",
        },
        {
            to: "/leave",
            label: "Review Leaves",
        },
        {
            to: "/payslips",
            label: "View Payslips",
        },
    ]

    return (
        <div className="min-h-full w-full bg-slate-50">
            <div className="w-full px-4 py-5 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                        Welcome Back, {admin?.firstName || "Admin"}!
                    </h1>

                    <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
                        {admin?.position || "Administrator"}
                        {" - "}
                        {admin?.department || "Administration"}
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon

                        return (
                            <div
                                key={index}
                                className="
                                    group
                                    relative
                                    flex
                                    min-h-[130px]
                                    items-center
                                    justify-between
                                    overflow-hidden
                                    rounded-xl
                                    border
                                    border-slate-200
                                    bg-white
                                    px-5
                                    py-5
                                    shadow-sm
                                    transition-all
                                    duration-300
                                    hover:-translate-y-0.5
                                    hover:border-slate-300
                                    hover:shadow-md
                                "
                            >
                                {/* Left accent */}
                                <div
                                    className="
                                        absolute
                                        left-0
                                        top-0
                                        h-full
                                        w-1
                                        bg-slate-300
                                        transition-colors
                                        duration-300
                                        group-hover:bg-[#0F172C]
                                    "
                                />

                                {/* Content */}
                                <div className="min-w-0">
                                    <p className="text-sm font-medium leading-5 text-slate-600">
                                        {stat.title}
                                    </p>

                                    <p className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
                                        {stat.value}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-400">
                                        {stat.description}
                                    </p>
                                </div>

                                {/* Icon */}
                                <div
                                    className="
                                        ml-3
                                        flex
                                        h-11
                                        w-11
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-lg
                                        bg-slate-100
                                        transition-all
                                        duration-300
                                        group-hover:bg-slate-200
                                    "
                                >
                                    <Icon
                                        className="
                                            h-5
                                            w-5
                                            text-slate-500
                                            transition-colors
                                            duration-300
                                            group-hover:text-[#0F172C]
                                        "
                                    />
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Quick Actions */}
                <div className="mt-7">
                    <h2 className="mb-3 text-lg font-semibold text-slate-900">
                        Quick Actions
                    </h2>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {quickActions.map((action) => (
                            <Link
                                key={action.to}
                                to={action.to}
                                className={`
                                    group
                                    inline-flex
                                    h-12
                                    items-center
                                    justify-between
                                    rounded-lg
                                    px-4
                                    text-sm
                                    font-medium
                                    transition-all
                                    duration-300

                                    ${action.primary
                                        ? `
                                                bg-[#0F172C]
                                                text-white
                                                hover:bg-[#17233F]
                                                hover:shadow-md
                                            `
                                        : `
                                                border
                                                border-slate-200
                                                bg-white
                                                text-slate-700
                                                hover:border-slate-300
                                                hover:bg-slate-50
                                                hover:text-[#0F172C]
                                                hover:shadow-sm
                                            `
                                    }
                                `}
                            >
                                <span>{action.label}</span>

                                <FaArrowRight
                                    className="
                                        h-4
                                        w-4
                                        transition-transform
                                        duration-300
                                        group-hover:translate-x-1
                                    "
                                />
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AdminDashboard
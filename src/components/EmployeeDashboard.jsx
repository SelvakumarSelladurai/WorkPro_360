import { Link } from "react-router-dom"
import { FaCalendarAlt, FaFileAlt, FaArrowRight } from "react-icons/fa"

const EmployeeDashboard = ({ data }) => {
    const emp = data?.employee

    const cards = [
        {
            icon: FaCalendarAlt,
            value: data?.currentMonthAttendance ?? 0,
            title: "Days Present",
            subtitle: "This month",
        },
        {
            icon: FaFileAlt,
            value: data?.pendingLeaves ?? 0,
            title: "Pending Leaves",
            subtitle: "Awaiting approval",
        },
        {
            icon: FaCalendarAlt,
            value: data?.latestPayslip
                ? `$${data.latestPayslip.netSalary?.toLocaleString() ?? "0"}`
                : "N/A",
            title: "Latest Payslip",
            subtitle: "Most recent payout",
        },
    ]

    return (
        <div className="min-h-full w-full bg-slate-50">
            <div className="w-full px-4 py-4 sm:px-6 lg:px-6">
                <div className="mb-8">
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                        Welcome, {emp?.firstName || "Employee"}!
                    </h1>

                    <p className="mt-2 text-sm text-slate-500 sm:text-base">
                        {emp?.position || "Employee"} - {emp?.department || "No Department"}
                    </p>
                </div>

                <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {cards.map((card, index) => {
                        const Icon = card.icon

                        return (
                            <div
                                key={index}
                                className="group relative flex min-h-[150px] items-center justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                            >
                                <div className="absolute left-0 top-0 h-full w-1 bg-slate-300 transition-colors duration-300 group-hover:bg-[#0F172C]" />

                                <div className="min-w-0">
                                    <p className="text-sm font-medium text-slate-600">
                                        {card.title}
                                    </p>

                                    <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                                        {card.value}
                                    </p>

                                    <p className="mt-2 text-sm text-slate-400">
                                        {card.subtitle}
                                    </p>
                                </div>

                                <div className="ml-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 transition-all duration-300 group-hover:bg-slate-200">
                                    <Icon className="h-5 w-5 text-slate-500 transition-colors duration-300 group-hover:text-[#0F172C]" />
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="mt-8">
                    <h2 className="mb-4 text-lg font-semibold text-slate-900">
                        Quick Actions
                    </h2>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Link
                            to="/attendance"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F172C] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#17233F] hover:shadow-md"
                        >
                            Mark Attendance
                            <FaArrowRight className="h-4 w-4" />
                        </Link>

                        <Link
                            to="/leave"
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:text-[#0F172C]"
                        >
                            Apply for Leave
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmployeeDashboard
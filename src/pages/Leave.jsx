import { useState } from "react"
import { FaCheck, FaTimes } from "react-icons/fa"

const dummyLeaveData = [
    {
        id: 1,
        employee: "David Michael",
        type: "ANNUAL",
        from: "Mar 27",
        to: "Mar 29, 2026",
        reason: "Out for a trip",
        status: "APPROVED",
    },
    {
        id: 2,
        employee: "Alex Matthew",
        type: "CASUAL",
        from: "Mar 23",
        to: "Mar 24, 2026",
        reason: "Going For Vacations",
        status: "REJECTED",
    },
    {
        id: 3,
        employee: "John Doe",
        type: "CASUAL",
        from: "Mar 27",
        to: "Mar 28, 2026",
        reason: "Going to visit a temple",
        status: "PENDING",
    },
    {
        id: 4,
        employee: "David Michael",
        type: "SICK",
        from: "Mar 15",
        to: "Mar 16, 2026",
        reason: "I had a fracture on leg",
        status: "APPROVED",
    },
]

const Leave = () => {
    const [leaves, setLeaves] = useState(dummyLeaveData)

    const handleApprove = (id) => {
        setLeaves((currentLeaves) =>
            currentLeaves.map((leave) =>
                leave.id === id
                    ? { ...leave, status: "APPROVED" }
                    : leave
            )
        )
    }

    const handleReject = (id) => {
        setLeaves((currentLeaves) =>
            currentLeaves.map((leave) =>
                leave.id === id
                    ? { ...leave, status: "REJECTED" }
                    : leave
            )
        )
    }

    const getStatusClass = (status) => {
        if (status === "APPROVED") {
            return "bg-emerald-50 text-emerald-600 border border-emerald-100"
        }

        if (status === "REJECTED") {
            return "bg-rose-50 text-rose-500 border border-rose-100"
        }

        return "bg-amber-50 text-amber-600 border border-amber-100"
    }

    return (
        <div className="min-h-full w-full bg-slate-50">
            <div className="w-full px-4 py-5 sm:px-6 lg:px-8">

                <div className="mb-6">
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                        Leave Management
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage leave applications
                    </p>
                </div>

                <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100 bg-slate-50">
                                    <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Employee
                                    </th>

                                    <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Type
                                    </th>

                                    <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Dates
                                    </th>

                                    <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Reason
                                    </th>

                                    <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Status
                                    </th>

                                    <th className="px-4 py-3 text-center text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {leaves.map((leave) => (
                                    <tr
                                        key={leave.id}
                                        className="border-b border-slate-100 last:border-b-0 transition-colors duration-200 hover:bg-slate-50"
                                    >
                                        <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-slate-700">
                                            {leave.employee}
                                        </td>

                                        <td className="px-4 py-3">
                                            <span className="inline-flex rounded-md bg-slate-100 px-2 py-1 text-[9px] font-medium text-slate-600">
                                                {leave.type}
                                            </span>
                                        </td>

                                        <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
                                            {leave.from} – {leave.to}
                                        </td>

                                        <td className="px-4 py-3 text-xs text-slate-500">
                                            {leave.reason}
                                        </td>

                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex rounded-md px-2 py-1 text-[9px] font-medium ${getStatusClass(
                                                    leave.status
                                                )}`}
                                            >
                                                {leave.status}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3">
                                            {leave.status === "PENDING" ? (
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleApprove(
                                                                leave.id
                                                            )
                                                        }
                                                        className="flex h-6 w-6 items-center justify-center rounded-md border border-emerald-100 bg-emerald-50 text-emerald-500 transition-all duration-200 hover:border-emerald-200 hover:bg-emerald-100"
                                                        aria-label="Approve leave"
                                                    >
                                                        <FaCheck className="h-2.5 w-2.5" />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleReject(
                                                                leave.id
                                                            )
                                                        }
                                                        className="flex h-6 w-6 items-center justify-center rounded-md border border-rose-100 bg-rose-50 text-rose-500 transition-all duration-200 hover:border-rose-200 hover:bg-rose-100"
                                                        aria-label="Reject leave"
                                                    >
                                                        <FaTimes className="h-2.5 w-2.5" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="h-6" />
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Leave
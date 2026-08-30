import { useState } from "react"
import { FaDownload, FaPlus } from "react-icons/fa"

const dummyPayslipData = [
    {
        id: 1,
        employee: "David Michael",
        period: "February 2026",
        basicSalary: 2000,
        netSalary: 2180,
    },
    {
        id: 2,
        employee: "Alex Matthew",
        period: "February 2026",
        basicSalary: 2000,
        netSalary: 2180,
    },
    {
        id: 3,
        employee: "John Doe",
        period: "February 2026",
        basicSalary: 1000,
        netSalary: 1090,
    },
    {
        id: 4,
        employee: "David Michael",
        period: "January 2026",
        basicSalary: 1000,
        netSalary: 1180,
    },
    {
        id: 5,
        employee: "Alex Matthew",
        period: "January 2026",
        basicSalary: 2000,
        netSalary: 2090,
    },
    {
        id: 6,
        employee: "John Doe",
        period: "January 2026",
        basicSalary: 2000,
        netSalary: 2090,
    },
]

const Payslips = () => {
    const [payslips, setPayslips] = useState(dummyPayslipData)

    const handleGeneratePayslip = () => {
        console.log("Generate Payslip")
    }

    const handleDownload = (payslip) => {
        console.log("Downloading payslip:", payslip)

        // Later you can replace this with your backend/API logic.
    }

    const formatCurrency = (amount) => {
        return `$${amount.toLocaleString()}`
    }

    return (
        <div className="min-h-full w-full bg-slate-50">
            <div className="w-full px-4 py-5 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                            Payslips
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Generate and manage employee payslips
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleGeneratePayslip}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 text-xs font-medium text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 hover:shadow-md active:scale-[0.98]"
                    >
                        <FaPlus className="h-3 w-3" />
                        Generate Payslip
                    </button>
                </div>

                {/* Payslip Table */}
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[750px] border-collapse">

                            {/* Table Header */}
                            <thead>
                                <tr className="border-b border-slate-100 bg-slate-50">

                                    <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Employee
                                    </th>

                                    <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Period
                                    </th>

                                    <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Basic Salary
                                    </th>

                                    <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Net Salary
                                    </th>

                                    <th className="px-4 py-3 text-center text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                        Action
                                    </th>

                                </tr>
                            </thead>

                            {/* Table Body */}
                            <tbody>
                                {payslips.map((payslip) => (
                                    <tr
                                        key={payslip.id}
                                        className="border-b border-slate-100 last:border-b-0 transition-colors duration-200 hover:bg-slate-50"
                                    >

                                        {/* Employee */}
                                        <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-slate-700">
                                            {payslip.employee}
                                        </td>

                                        {/* Period */}
                                        <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
                                            {payslip.period}
                                        </td>

                                        {/* Basic Salary */}
                                        <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
                                            {formatCurrency(payslip.basicSalary)}
                                        </td>

                                        {/* Net Salary */}
                                        <td className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-slate-800">
                                            {formatCurrency(payslip.netSalary)}
                                        </td>

                                        {/* Action */}
                                        <td className="px-4 py-3">
                                            <div className="flex justify-center">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDownload(payslip)
                                                    }
                                                    className="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 px-2.5 py-1.5 text-[9px] font-medium text-indigo-600 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-700"
                                                >
                                                    <FaDownload className="h-2.5 w-2.5" />
                                                    Download
                                                </button>
                                            </div>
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

export default Payslips
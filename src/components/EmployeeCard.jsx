import { FaEdit, FaTrash } from "react-icons/fa"

const EmployeeCard = ({ employee, onDelete, onEdit }) => {
    const initials = `${employee?.firstName?.charAt(0) || ""}${employee?.lastName?.charAt(0) || ""}`.toUpperCase()

    return (
        <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
            <div className="absolute left-0 top-0 h-full w-1 bg-slate-300 transition-colors duration-300 group-hover:bg-[#0F172C]" />

            <div className="bg-slate-50 px-4 pt-3">
                <div className="flex items-start justify-between">
                    <span className="inline-flex rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-medium text-slate-600">
                        {employee?.department || "No Department"}
                    </span>

                    <div className="flex items-center gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <button
                            type="button"
                            onClick={() => onEdit?.(employee)}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white hover:text-[#0F172C]"
                            aria-label="Edit employee"
                        >
                            <FaEdit className="h-3.5 w-3.5" />
                        </button>

                        <button
                            type="button"
                            onClick={() => onDelete?.(employee)}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white hover:text-rose-500"
                            aria-label="Delete employee"
                        >
                            <FaTrash className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </div>

                <div className="flex h-28 items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-lg font-medium text-indigo-500">
                        {initials}
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-100 px-4 py-4">
                <h3 className="truncate text-sm font-semibold text-slate-800">
                    {employee?.firstName} {employee?.lastName}
                </h3>

                <p className="mt-1 truncate text-xs text-slate-500">
                    {employee?.position || "Employee"}
                </p>
            </div>
        </div>
    )
}

export default EmployeeCard
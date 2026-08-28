import { useCallback, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { FaPlus, FaSearch } from "react-icons/fa"
import { dummyEmployeeData, DEPARTMENTS } from "../assets/assets"
import EmployeeCard from "../components/EmployeeCard"

const Employees = () => {
    const [employees, setEmployees] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("")
    const [selectedDept, setSelectedDept] = useState("")

    const fetchEmployees = useCallback(() => {
        setLoading(true)

        const timer = setTimeout(() => {
            setEmployees(dummyEmployeeData)
            setLoading(false)
        }, 500)

        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        const cleanup = fetchEmployees()

        return cleanup
    }, [fetchEmployees])

    const filteredEmployees = employees.filter((employee) => {
        const name = `${employee?.firstName || ""} ${employee?.lastName || ""}`.toLowerCase()
        const position = (employee?.position || "").toLowerCase()
        const department = employee?.department || ""

        const searchText = search.toLowerCase()

        const matchesSearch = name.includes(searchText) || position.includes(searchText)
        const matchesDepartment = !selectedDept || department === selectedDept

        return matchesSearch && matchesDepartment
    })

    const handleDelete = (employee) => {
        setEmployees((currentEmployees) =>
            currentEmployees.filter((item) => item.id !== employee.id)
        )
    }

    const handleEdit = (employee) => {
        console.log("Edit employee:", employee)
    }

    return (
        <div className="min-h-full w-full bg-slate-50">
            <div className="w-full px-4 py-5 sm:px-6 lg:px-8">

                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                            Employees
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Manage your team members
                        </p>
                    </div>

                    <Link
                        to="/employees/add"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0F172C] px-4 text-sm font-medium text-white transition-all duration-300 hover:bg-[#17233F] hover:shadow-md"
                    >
                        <FaPlus className="h-3 w-3" />
                        Add Employee
                    </Link>
                </div>

                <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <FaSearch className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search employees..."
                            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                        />
                    </div>

                    <select
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition-all duration-200 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 sm:w-52"
                    >
                        <option value="">All Departments</option>

                        {DEPARTMENTS.map((department) => (
                            <option key={department} value={department}>
                                {department}
                            </option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-48 animate-pulse rounded-xl border border-slate-200 bg-white"
                            />
                        ))}
                    </div>
                ) : filteredEmployees.length === 0 ? (
                    <div className="flex min-h-48 items-center justify-center rounded-xl border border-slate-200 bg-white">
                        <p className="text-sm text-slate-500">
                            No employees found.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredEmployees.map((employee) => (
                            <EmployeeCard
                                key={employee.id}
                                employee={employee}
                                onDelete={handleDelete}
                                onEdit={handleEdit}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Employees
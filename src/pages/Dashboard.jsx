import { useEffect, useState } from "react"
import { dummyAdminDashboardData } from "../assets/assets"
import Loading from "../components/Loading"
import EmployeeDashboard from "../components/EmployeeDashboard"
import AdminDashboard from "../components/AdminDashboard"

const Dashboard = () => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setData(dummyAdminDashboardData)

        const timer = setTimeout(() => {
            setLoading(false)
        }, 500)

        return () => clearTimeout(timer)
    }, [])

    // if (loading) {
    //     return <Loading />
    // }

    if (!data) {
        return (
            <p className="py-12 text-center text-slate-500">
                Failed to load dashboard
            </p>
        )
    }

    if (data.role === "Admin") {
        return <AdminDashboard data={data} />
    }

    return <EmployeeDashboard data={data} />
}

export default Dashboard
import { Link } from "react-router-dom"
import { useState } from "react"
import LoginLeftSide from "./LoginLeftSide"
import { FaArrowCircleLeft, FaEye, FaEyeSlash, FaSignInAlt } from "react-icons/fa"

const LoginForm = ({ role, title, subtitle }) => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        if (!email.trim() || !password.trim()) {
            setError("Please enter your email address and password.")
            return
        }

        setLoading(true)

        try {
            await new Promise((resolve) => setTimeout(resolve, 1000))
        } catch {
            setError("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="h-screen w-full flex overflow-hidden bg-white">
            <section className="hidden md:block w-1/2 h-screen overflow-hidden">
                <LoginLeftSide />
            </section>

            <main className="w-full md:w-1/2 h-screen flex items-center justify-center px-6 sm:px-10 lg:px-16 overflow-hidden">
                <div className="w-full max-w-md">
                    <Link to="/login" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-slate-700 mb-7 transition-colors">
                        <FaArrowCircleLeft className="text-base" />
                        Back to portals
                    </Link>

                    <div className="mb-7">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="px-3 py-1 rounded-full bg-[#071A33] text-[#38BDF8] border border-[#16365C] text-xs font-medium capitalize">
                                {role}
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900">
                            {title}
                        </h1>

                        <p className="mt-2 text-sm sm:text-base text-slate-500">
                            {subtitle}
                        </p>
                    </div>

                    {error && (
                        <div className="mb-5 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                                Email address
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email address"
                                autoComplete="email"
                                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-[#24578A] focus:bg-white focus:ring-4 focus:ring-[#0B2A4F]/10"
                            />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                                    Password
                                </label>

                                <Link to="/forgot-password" className="text-xs font-medium text-[#24578A] hover:text-[#071A33] transition-colors">
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    className="w-full h-12 px-4 pr-12 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-[#24578A] focus:bg-white focus:ring-4 focus:ring-[#0B2A4F]/10"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#071A33] transition-colors"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                className="h-4 w-4 rounded border-slate-300 text-[#071A33] focus:ring-[#24578A]"
                            />

                            <label htmlFor="remember" className="text-sm text-slate-500">
                                Remember me
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-[#071A33] border border-[#16365C] text-white text-sm font-medium transition-all duration-300 hover:bg-[#0B2A4F] hover:border-[#24578A] hover:shadow-lg hover:shadow-[#071A33]/30 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    <FaSignInAlt className="text-sm" />
                                    Sign in
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-7 flex items-center gap-4">
                        <div className="h-px flex-1 bg-slate-200" />
                        <span className="text-xs text-slate-400">Secure access</span>
                        <div className="h-px flex-1 bg-slate-200" />
                    </div>

                    <p className="mt-4 text-center text-xs text-slate-400">
                        Employee Management System
                    </p>
                </div>
            </main>
        </div>
    )
}

export default LoginForm
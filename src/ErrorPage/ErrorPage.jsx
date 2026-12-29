import React from 'react'
import { Link, useNavigate } from 'react-router'

const ErrorPage = () => {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-6">

            <div className="max-w-xl w-full text-center">

                {/* 404 Number */}
                <h1 className="text-[140px] md:text-[190px] font-extrabold leading-none tracking-tighter
                    bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400
                    bg-clip-text text-transparent">
                    404
                </h1>

                {/* Error Message */}
                <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
                    Oops! Page Not Found
                </h2>

                <p className="text-slate-400 mt-4 text-base md:text-lg leading-relaxed">
                    The page you're looking for doesn't exist or may have been moved.
                    Let's get you back on track.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">

                    <Link
                        to="/"
                        className="w-full sm:w-auto px-8 py-3 rounded-xl bg-indigo-600
                        hover:bg-indigo-500 text-white font-semibold transition duration-300
                        shadow-lg shadow-indigo-500/20"
                >
                        Go to Homepage
                    </Link>

                    <button
                        onClick={() => navigate(-1)}
                        className="w-full sm:w-auto px-8 py-3 rounded-xl border border-slate-600
                        hover:bg-white/10 text-white font-semibold transition duration-300"
                    >
                        Go Back
                    </button>

                </div>

                {/* Footer */}
                <p className="text-slate-600 text-sm mt-16">
                    Error Code: 404 | Page Not Found
                </p>

            </div>
        </div>
    )
}

export default ErrorPage;
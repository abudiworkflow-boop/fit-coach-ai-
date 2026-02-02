import React from 'react'

/**
 * App header component
 */
export function Header({ userName, onShowStats, showStatsButton = false }) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
      {/* Logo and title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-xl flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 text-white"
          >
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-semibold text-slate-100">Fitness Coach</h1>
          <p className="text-xs text-slate-500">Your AI-powered trainer</p>
        </div>
      </div>

      {/* User info and mobile stats button */}
      <div className="flex items-center gap-3">
        {/* Mobile stats button */}
        {showStatsButton && (
          <button
            onClick={onShowStats}
            className="lg:hidden p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            aria-label="Show stats"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 text-emerald-400"
            >
              <path fillRule="evenodd" d="M3 6a3 3 0 013-3h12a3 3 0 013 3v12a3 3 0 01-3 3H6a3 3 0 01-3-3V6zm4.5 7.5a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0v-2.25a.75.75 0 01.75-.75zm3.75-1.5a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0V12zm2.25-3a.75.75 0 01.75.75v6.75a.75.75 0 01-1.5 0V9.75A.75.75 0 0113.5 9zm3.75-1.5a.75.75 0 00-1.5 0v9a.75.75 0 001.5 0v-9z" clipRule="evenodd" />
            </svg>
          </button>
        )}

        {/* User badge */}
        <div className="flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-lg">
          <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-white">
              {userName.charAt(0).toUpperCase()}
            </span>
          </div>
          <span className="text-sm text-slate-300 hidden sm:block">{userName}</span>
        </div>
      </div>
    </header>
  )
}

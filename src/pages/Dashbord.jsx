
import React, { useState } from 'react'

const Dashbord = () => {

  const [show, setshow] = useState(true)
  const [projectshow, setprojectshow] = useState(true)
  const [teamshow, setteamshow] = useState(true)

  return (
    <div className="fixed left-1 top-1 h-screen z-20">

      <div className="h-[calc(100vh-8px)] w-45 bg-white border border-slate-200 shadow-sm rounded-l-2xl flex flex-col">

        {/* Top section */}
        <div className="px-4 pt-6 pb-4 border-b border-slate-100">
          <h1 className="text-lg font-bold text-slate-800">
            Taskbito
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Workspace
          </p>
        </div>

        {/* Main menu */}
        <div className="px-2 pt-5">

          <button
            onClick={() => setshow(!show)}
            className="w-full flex justify-between items-center px-2 mb-3 text-xs font-semibold text-slate-400 uppercase"
          >
            Menu
            <span>{show ? "−" : "+"}</span>
          </button>

          {show && (
            <ul className="flex flex-col gap-1 text-sm">

              <li className="bg-blue-50 text-blue-600 rounded-lg px-3 py-2 font-medium cursor-pointer">
                🏠 Dashboard
              </li>

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer transition">
                📋 My Tasks
              </li>

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer transition">
                📊 Index
              </li>

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer transition">
                📅 Calendar
              </li>

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer transition">
                📈 Reports
              </li>

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer transition">
                💼 Portfolio
              </li>

            </ul>
          )}

        </div>

        {/* Projects section */}
        <div className="px-2 mt-7">

          <button
            onClick={() => setprojectshow(!projectshow, console.log(projectshow))
            }
            
            className="w-full flex justify-between items-center px-2 text-sm font-semibold text-slate-500"
          >
            Projects
            <span>{projectshow ? "−" : "+"}</span>
          </button>

          {projectshow && (
            <ul className="flex flex-col gap-1 mt-3 text-xs">

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer">
                Product Management
              </li>

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer">
                Project Manager
              </li>

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer">
                Netflix RE Website
              </li>

            </ul>
          )}

        </div>

        {/* Team section */}
        <div className="px-2 mt-7">

          <button
            onClick={() => setteamshow(!teamshow)}
            className="w-full flex justify-between items-center px-2 text-sm font-semibold text-slate-500"
          >
            Team
            <span>{teamshow ? "−" : "+"}</span>
          </button>

          {teamshow && (
            <ul className="flex flex-col gap-1 mt-3 text-xs">

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer">
                All Team
              </li>

              <li className="text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 cursor-pointer">
                Product Team
              </li>

            </ul>
          )}

        </div>

        {/* Bottom section */}
        <div className="mt-auto border-t border-slate-100 px-2 py-4 flex flex-col gap-1">

          <button className="text-left text-sm text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 transition">
            👥 Invite Team
          </button>

          <button className="text-left text-sm text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 transition">
            ❓ Support
          </button>

          <button className="text-left text-sm text-slate-600 hover:bg-slate-100 rounded-lg px-3 py-2 transition">
            ⚙️ Settings
          </button>

        </div>

      </div>
    </div>
  )
}

export default Dashbord

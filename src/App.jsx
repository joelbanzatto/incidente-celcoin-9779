import React from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { Clock, ListChecks, AlertTriangle, GitBranch } from 'lucide-react';
import Timeline from './pages/Timeline.jsx';
import Actions from './pages/Actions.jsx';
import Flow from './pages/Flow.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-300">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Incidente da Celcoin #9779</span>
              <span className="text-slate-500 font-normal">·</span>
              <span className="text-slate-400 font-normal">04/05/2026</span>
            </div>
            <div className="flex gap-1">
              <NavLink
                to="/flow"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`
                }
              >
                <GitBranch className="w-4 h-4" />
                Fluxo
              </NavLink>
              <NavLink
                to="/timeline"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`
                }
              >
                <Clock className="w-4 h-4" />
                Timeline
              </NavLink>
              <NavLink
                to="/actions"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`
                }
              >
                <ListChecks className="w-4 h-4" />
                Acionáveis
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/flow" replace />} />
          <Route path="/flow" element={<Flow />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/actions" element={<Actions />} />
        </Routes>
      </main>
    </div>
  );
}

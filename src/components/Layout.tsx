import { Link, NavLink, Outlet } from 'react-router-dom';
import { Database, GitBranch, Globe, Hammer, LayoutGrid } from 'lucide-react';

const navLinkBase = 'inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors';
const navLinkActive = 'bg-white text-blue-600 shadow-sm';
const navLinkInactive = 'text-gray-600 hover:text-gray-900';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">API Demo Hub</h1>
                <p className="text-xs text-gray-600">REST, GraphQL & JSON Builder</p>
              </div>
            </Link>

            <nav className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
              <NavLink to="/" end className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : navLinkInactive}`}>
                <LayoutGrid className="w-4 h-4" /> Home
              </NavLink>
              <NavLink to="/rest" className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : navLinkInactive}`}>
                <Globe className="w-4 h-4" /> REST
              </NavLink>
              <NavLink to="/graphql" className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : navLinkInactive}`}>
                <GitBranch className="w-4 h-4" /> GraphQL
              </NavLink>
              <NavLink to="/builder" className={({ isActive }) => `${navLinkBase} ${isActive ? navLinkActive : navLinkInactive}`}>
                <Hammer className="w-4 h-4" /> Builder
              </NavLink>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="text-center text-sm text-gray-500 pb-8">
        <p>Interactive demos for REST, GraphQL, and JSON data composition</p>
      </footer>
    </div>
  );
}

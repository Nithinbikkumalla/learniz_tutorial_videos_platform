import { Outlet, Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex flex-col">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 transition-colors">
            <BookOpen className="w-6 h-6" />
            <span className="font-bold text-xl tracking-tight">Learniz</span>
          </Link>
          <nav className="hidden sm:flex gap-6 text-sm font-medium text-slate-600">
            <Link to="/category/institute" className="hover:text-indigo-600 transition-colors">Institute</Link>
            <Link to="/category/faculty" className="hover:text-indigo-600 transition-colors">Faculty</Link>
            <Link to="/category/student" className="hover:text-indigo-600 transition-colors">Student</Link>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Learniz. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

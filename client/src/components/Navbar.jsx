import { Link } from "react-router-dom";
import { CheckSquare } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <CheckSquare className="text-blue-600" />
          TaskFlow
        </div>

        <nav className="flex gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link to="/tasks" className="hover:text-blue-600 transition">
            Tasks
          </Link>
        </nav>
      </div>
    </header>
  );
}

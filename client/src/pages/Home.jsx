import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          Organize your work.
          <br />
          Stay focused.
        </h1>

        <p className="text-slate-500 mb-8 text-lg">
          A minimal task manager to track priorities, manage deadlines, and stay
          productive.
        </p>

        <Link
          to="/tasks"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition shadow-sm"
        >
          Start Managing Tasks
        </Link>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-r from-blue-200 to-indigo-200">
      <header className="p-6 text-center">
        <h1 className="text-5xl font-bold text-gray-800">E-Learn 2026</h1>
        <p className="mt-2 text-gray-700 text-lg">Learn from the best courses online!</p>
        <div className="mt-4">
          <Link to="/courses" className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700">Browse Courses</Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center items-center">
        <img src="https://images.unsplash.com/photo-1581090700227-2e7f0b90d0d2?auto=format&fit=crop&w=800&q=80" 
             alt="Learning" 
             className="rounded-lg shadow-lg max-w-xl"/>
      </main>

      <footer className="p-6 text-center text-gray-600">© 2026 E-Learn Platform</footer>
    </div>
  );
};

export default Landing;

import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

const Header = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">E-Learn</Link>
      <nav className="space-x-4">
        <Link to="/courses" className="hover:underline">Courses</Link>
        {user ? (
          <>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            {user.role === "admin" && <Link to="/admin" className="hover:underline">Admin</Link>}
            <button onClick={logout} className="ml-2 px-2 py-1 bg-red-500 rounded hover:bg-red-600">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/signup" className="hover:underline">Signup</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-800 p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo/Home Link */}
        <Link to="/" className="text-xl font-bold">
          My Dashboard App
        </Link>

        {/* Navigation Links */}
        <div className="space-x-4">
          {user ? (
            <>
              {/* Links for logged-in users */}
              <Link to="/dashboard" className="hover:text-gray-300">
                Clients
              </Link>
              <Link to="/projects" className="hover:text-gray-300">
                Projects
              </Link>
              {/* Show admin links if user is an admin */}
              {user.role === "admin" && (
                <>
                  <Link to="/add-client" className="hover:text-gray-300">
                    Add Client
                  </Link>
                  <Link to="/add-project" className="hover:text-gray-300">
                    Add Project
                  </Link>
                </>
              )}
              <button onClick={logout} className="hover:text-gray-300">
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Links for unauthenticated users */}
              <Link to="/" className="hover:text-gray-300">
                Home
              </Link>
              <Link to="/login" className="hover:text-gray-300">
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-indigo-600 text-white py-20 px-4 md:px-8">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Manage Your Projects and Clients with Ease
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
            A comprehensive solution for tracking clients and managing projects,
            designed to streamline your workflow and boost productivity.
          </p>
          <Link
            to={user ? "/dashboard" : "/login"}
            className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition-colors duration-300"
          >
            {user ? "Go to Dashboard" : "Get Started"}
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-4 md:px-8">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-indigo-600 text-4xl mb-4">
                <i className="fas fa-users"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Client Management</h3>
              <p className="text-gray-600">
                Effortlessly add, edit, and view all your clients in one place.
                Stay organized and keep all client information at your
                fingertips.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-indigo-600 text-4xl mb-4">
                <i className="fas fa-tasks"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Project Tracking</h3>
              <p className="text-gray-600">
                Monitor and manage all projects, assigning them to specific
                clients and tracking their progress from start to finish.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-indigo-600 text-4xl mb-4">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Access</h3>
              <p className="text-gray-600">
                Our platform uses JWT-based authentication to ensure secure,
                role-based access for all users, from admins to standard users.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

// src/pages/ClientProfileView.tsx

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";

// Define the data shapes
interface Client {
  _id: string;
  name: string;
  email: string;
  contactPerson: string;
}

interface Project {
  _id: string;
  name: string;
  description: string;
  // This page assumes your API returns the client's ID in the project object
  client: string;
}

const ClientProfileView = () => {
  const { id } = useParams<{ id: string }>(); // Get the client ID from the URL
  const [client, setClient] = useState<Client | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch the client's details
        const clientResponse = await api.get(`/clients/${id}`);
        setClient(clientResponse.data);

        // Fetch all projects for this client
        const projectsResponse = await api.get(`/clients/${id}/projects`);
        setProjects(projectsResponse.data);
      } catch (err) {
        console.error("Error fetching client data:", err);
        setError("Failed to fetch client data or projects.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]); // Re-run the effect if the client ID in the URL changes

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl">Loading client profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl text-red-500">{error}</p>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl text-gray-500">Client not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{client.name}</h1>
        <p className="text-gray-600 mb-2">
          <strong>Contact Person:</strong> {client.contactPerson}
        </p>
        <p className="text-gray-600">
          <strong>Email:</strong> {client.email}
        </p>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Associated Projects
      </h2>
      {projects.length > 0 ? (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {projects.map((project) => (
              <li key={project._id} className="p-4 hover:bg-gray-50">
                <h3 className="text-lg font-medium text-indigo-600">
                  <Link to={`/edit-project/${project._id}`}>
                    {project.name}
                  </Link>
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  {project.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <p className="text-gray-500">No projects found for this client.</p>
        </div>
      )}
    </div>
  );
};

export default ClientProfileView;

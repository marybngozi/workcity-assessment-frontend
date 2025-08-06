// src/pages/AddEditProject.tsx

import React, { useEffect, useState, type FormEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { isAxiosError } from "axios";
import type { Client } from "../types";

// Define the shape of the form data
interface ProjectFormData {
  name: string;
  client: string;
  status: string;
}

const AddEditProject = () => {
  const { id } = useParams<{ id: string }>(); // Get the project ID from the URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState<ProjectFormData>({
    name: "",
    client: "",
    status: "pending",
  });
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditing = !!id;

  // Fetch data for the form on mount
  useEffect(() => {
    // Fetch the list of all clients for the dropdown
    const fetchClients = async () => {
      try {
        const response = await api.get("/clients");
        setClients(response.data);
      } catch (err) {
        console.error("Failed to fetch clients:", err);
        setError("Failed to fetch clients.");
      }
    };

    // If we're editing, fetch the specific project data
    const fetchProject = async () => {
      try {
        const response = await api.get(`/projects/${id}`);
        const projectData = response.data;
        setFormData({
          name: projectData.name,
          client: projectData.client,
          status: projectData.status,
        });
      } catch (err) {
        console.error("Failed to fetch project data:", err);
        setError("Failed to fetch project data.");
      }
    };

    fetchClients();
    if (isEditing) {
      fetchProject();
    }
  }, [id, isEditing]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isEditing) {
        await api.put(`/projects/${id}`, formData);
      } else {
        await api.post("/projects", formData);
      }
      navigate("/projects"); // Navigate back to the projects dashboard
    } catch (err) {
      setError(
        isAxiosError(err) && err.response
          ? err.response?.data?.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          {isEditing ? "Edit Project" : "Add New Project"}
        </h2>
        {error && (
          <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Project Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="client"
              className="block text-sm font-medium text-gray-700"
            >
              Client
            </label>
            <select
              id="client"
              name="client"
              required
              value={formData.client}
              onChange={handleChange}
              className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Select a client...</option>
              {clients.map((client) => (
                <option key={client._id} value={client._id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="status"
              className="block text-sm font-medium text-gray-700"
            >
              Client
            </label>
            <select
              id="status"
              name="status"
              required
              value={formData.status}
              onChange={handleChange}
              className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Select a status...</option>
              {["pending", "in-progress", "completed"].map((stat) => (
                <option key={stat} value={stat}>
                  {stat}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
              loading ? "bg-indigo-400" : "bg-indigo-600 hover:bg-indigo-700"
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
          >
            {loading
              ? isEditing
                ? "Saving..."
                : "Adding..."
              : isEditing
              ? "Save Changes"
              : "Add Project"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEditProject;

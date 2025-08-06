// src/pages/AddEditClient.tsx

import React, { useEffect, useState, type FormEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { isAxiosError } from "axios";

// Define the shape of the form data
interface ClientFormData {
  name: string;
  email: string;
  contactPerson: string;
}

const AddEditClient = () => {
  const { id } = useParams<{ id: string }>(); // Get the client ID from the URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState<ClientFormData>({
    name: "",
    email: "",
    contactPerson: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Use this state to track if we're in edit mode
  const isEditing = !!id;

  // Fetch client data if we're in edit mode
  useEffect(() => {
    if (isEditing) {
      const fetchClient = async () => {
        try {
          const response = await api.get(`/clients/${id}`);
          const clientData = response.data;
          setFormData({
            name: clientData.name,
            email: clientData.email,
            contactPerson: clientData.contactPerson,
          });
        } catch (err) {
          console.error("Failed to fetch clients:", err);
          setError("Failed to fetch client data.");
        }
      };
      fetchClient();
    }
  }, [id, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        // Update an existing client
        await api.put(`/clients/${id}`, formData);
      } else {
        // Add a new client
        await api.post("/clients", formData);
      }
      navigate("/dashboard"); // Navigate back to the dashboard after success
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
          {isEditing ? "Edit Client" : "Add New Client"}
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
              Client Name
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
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Contact Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="contactPerson"
              className="block text-sm font-medium text-gray-700"
            >
              Contact Person
            </label>
            <input
              id="contactPerson"
              name="contactPerson"
              type="text"
              required
              value={formData.contactPerson}
              onChange={handleChange}
              className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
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
              : "Add Client"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEditClient;

import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api";

export const ApiService = {
    createData: async (url: string, data: any) => {
        try {
            const response = await axios.post(`${BASE_URL}/${url}/`, data);
            return response.data;
        } catch (error) {
            console.error("Error creating data:", error);
            throw error;
        }
    },

    showData: async (url: string, id: number) => {
        try {
            const response = await axios.get(`${BASE_URL}/${url}/${id}`);
            return response.data;
        } catch (error) {
            console.error("Error getting data:", error);
            throw error;
        }
    },

    getData: async (url: string) => {
        try {
            const response = await axios.get(`${BASE_URL}/${url}`);
            return response.data;
        } catch (error) {
            console.error("Error getting data:", error);
            throw error;
        }
    },

    updateData: async (url: string, data: any) => {
        try {
            const response = await axios.put(`${BASE_URL}/${url}`, data);
            return response.data;
        } catch (error) {
            console.error("Error updating data:", error);
            throw error;
        }
    },

    deleteData: async (url: string) => {
        try {
            const response = await axios.delete(`${BASE_URL}/${url}`);
            return response.data;
        } catch (error) {
            console.error("Error deleting data:", error);
            throw error;
        }
    }
};


/*
  Demo: For creation of new data
  await apiService.createData("products/", { name, price });
*/
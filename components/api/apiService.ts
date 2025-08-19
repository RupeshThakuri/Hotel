import axios from "axios"

const BASE_URL = "http://127.0.0.1:8000/api"

export const ApiService = {
  createData: async (url: string, data: any, queryParams?: Record<string, any>) => {
    try {
      let fullUrl = `${BASE_URL}/${url}/`

      // Add query parameters if provided
      if (queryParams) {
        const params = new URLSearchParams()
        Object.entries(queryParams).forEach(([key, value]) => {
          if (value !== null && value !== undefined) {
            params.append(key, String(value))
          }
        })
        if (params.toString()) {
          fullUrl += `?${params.toString()}`
        }
      }

      console.log("Sending data to API:", { url: fullUrl, data })

      const response = await axios.post(fullUrl, data, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      })

      console.log("API Response:", response.data)
      return response.data
    } catch (error: any) {
      console.error("Error creating data:", error)

      // Handle axios error response
      if (error.response) {
        console.error("Error response data:", error.response.data)
        console.error("Error response status:", error.response.status)
        throw new Error(error.response.data.message ?? `HTTP error! status: ${error.response.status}`)
      }

      throw error
    }
  },

  showData: async (url: string, id: number) => {
    try {
      const response = await axios.get(`${BASE_URL}/${url}/${id}`, {
        headers: {
          Accept: "application/json",
        },
      })
      return response.data
    } catch (error: any) {
      console.error("Error getting data:", error)

      if (error.response) {
        console.error("Error response data:", error.response.data)
        throw new Error(error.response.data.message ?? `HTTP error! status: ${error.response.status}`)
      }

      throw error
    }
  },

  getData: async (url: string) => {
    try {
      const response = await axios.get(`${BASE_URL}/${url}`, {
        headers: {
          Accept: "application/json",
        },
      })
      return response.data
    } catch (error: any) {
      console.error("Error getting data:", error)

      if (error.response) {
        console.error("Error response data:", error.response.data)
        throw new Error(error.response.data.message ?? `HTTP error! status: ${error.response.status}`)
      }

      throw error
    }
  },

  updateData: async (url: string, data: any) => {
    try {
      const response = await axios.put(`${BASE_URL}/${url}`, data, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      })
      return response.data
    } catch (error: any) {
      console.error("Error updating data:", error)

      if (error.response) {
        console.error("Error response data:", error.response.data)
        throw new Error(error.response.data.message ?? `HTTP error! status: ${error.response.status}`)
      }

      throw error
    }
  },

  deleteData: async (url: string) => {
    try {
      const response = await axios.delete(`${BASE_URL}/${url}`, {
        headers: {
          Accept: "application/json",
        },
      })
      return response.data
    } catch (error: any) {
      console.error("Error deleting data:", error)

      if (error.response) {
        console.error("Error response data:", error.response.data)
        throw new Error(error.response.data.message ?? `HTTP error! status: ${error.response.status}`)
      }

      throw error
    }
  },

  userDefinedFunction: async (url: string, id: number, section: string, data: any) => {
    try {
      // Use PATCH method and send data with 'data' key (not 'body')
      const response = await axios.patch(`${BASE_URL}/${url}/${id}/${section}`, data, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      return response.data;
    } catch (error: any) {
      console.error("Error in user-defined function:", error);

      if (error.response) {
        console.error("Error response data:", error.response.data);
        throw new Error(error.response.data.message ?? `HTTP error! status: ${error.response.status}`);
      }

      throw error;
    }
  }
}

/*
  Demo: For creation of new data
  await ApiService.createData("products", { name, price });
  
  For items with room ID:
  await ApiService.createData("items", itemsArray, { roomID: 1 });
*/

import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const categoriesService = {
  async getAll() {
    const res = await axios.get(`${API_URL}/categories`, {
      withCredentials: true,
    });
    return res.data;
  },

  async create(data: any) {
    const res = await axios.post(`${API_URL}/categories`, data, {
      withCredentials: true,
    });
    return res.data;
  },

  async update(id: string, data: any) {
    const res = await axios.patch(`${API_URL}/categories/${id}`, data, {
      withCredentials: true,
    });
    return res.data;
  },

  async delete(id: string) {
    const res = await axios.delete(`${API_URL}/categories/${id}`, {
      withCredentials: true,
    });
    return res.data;
  },
};

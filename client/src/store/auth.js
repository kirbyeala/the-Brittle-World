import { defineStore } from "pinia";
import API from "../services/api";

function decodeToken(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore("auth", {
  state: () => {
    const token = localStorage.getItem("token");
    return {
      token,
      user: token ? decodeToken(token) : null
    };
  },

  actions: {
    async login(data) {
      const res = await API.post("/auth/login", data);

      this.token = res.data.token;
      localStorage.setItem("token", res.data.token);

      this.user = decodeToken(res.data.token);
    },

    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem("token");
    }
  }
});
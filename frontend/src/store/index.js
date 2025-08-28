import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: localStorage.getItem("token") || null,
    username: localStorage.getItem("username") || null,
    isAuthenticated: !!localStorage.getItem("token"),
  }),

  actions: {
    login(token, username) {
      this.token = token;
      this.username = username;
      this.isAuthenticated = true;
      localStorage.setItem("token", token);
      localStorage.setItem("username", username);
    },

    logout() {
      this.token = null;
      this.username = null;
      this.isAuthenticated = false;
      localStorage.removeItem("token");
      localStorage.removeItem("username");
    },
  },
});

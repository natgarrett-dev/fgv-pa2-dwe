import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000"
});

export default {
  getUsers() {
    return api.get("/users");
  },

  addUser(user) {
    return api.post("/users", user);
  }
};
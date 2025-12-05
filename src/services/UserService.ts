import axios from "axios";

// Define User Type matching JSONPlaceholder
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
  address: {
    street: string;
    city: string;
  }
}

const apiClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com/users",
});

// Get all users
export const getUsers = () => apiClient.get<User[]>("/");

// Get single user (optional based on requirements, but good to have)
export const getUser = (id: number) => apiClient.get<User>("/" + id);
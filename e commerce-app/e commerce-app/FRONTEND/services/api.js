import axios from 'axios';


// Creating a centralized Axios instance connected to your Express server
const API = axios.create({
    baseURL: 'http://localhost:5000/api/v1', // Adjust if your backend port is different
    withCredentials: true, // Crucial for secure JWT HttpOnly cookie handling
    headers: {
        'Content-Type': 'application/json',
    }
});

export default API;


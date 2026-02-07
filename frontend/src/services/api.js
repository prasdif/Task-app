import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor to add token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        console.log(`Making request to ${config.url}`);

        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        } else {
            // Check if it's a protected route (not login/register)
            if (config.url && !config.url.includes('/login') && !config.url.includes('/register')) {
                console.warn('No token found in localStorage for protected route!');
                // If we are on a protected page (not login/register), alert and redirect
                if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
                    alert("Session expired or token missing. Please login again.");
                    window.location.href = '/login';
                    // Cancel request
                    return Promise.reject(new Error("No token provided"));
                }
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor to handle 401 (optional: logout user)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // localStorage.removeItem('token');
            // window.location.href = '/login'; 
            // Avoid forced redirect loops in case of initial load check
        }
        return Promise.reject(error);
    }
);

export default api;

import axiosInstance from "./axios";

export const initializeAuthToken = async () => {
    if (localStorage.getItem("authToken")) {
        return localStorage.getItem("authToken");
    }

    const identifier = import.meta.env.VITE_STRAPI_SERVICE_EMAIL;
    const password = import.meta.env.VITE_STRAPI_SERVICE_PASSWORD;


    if (!identifier || !password) {
        console.warn("⚠️ Missing service account credentials in .env file");
        return null;
    }

    try {
        const response = await axiosInstance.post("/auth/local", {
            identifier,
            password,
        });

        const { jwt } = response.data;

        localStorage.setItem("authToken", jwt);
        return jwt;
    } catch (error) {
        console.error(
            "❌ Background authentication failed:",
            error.friendlyMessage || error.message,
        );
        return null;
    }
};

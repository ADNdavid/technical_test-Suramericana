import axiosInstance from "./axios"; 

export const loginAndGetToken = async (identifier, password) => {
  try {
    const response = await axiosInstance.post("/api/auth/local", {
      identifier,
      password,
    });

    const { jwt, user } = response.data;

    localStorage.setItem("authToken", jwt);
    localStorage.setItem("authUser", JSON.stringify(user));

    return jwt;
  } catch (error) {
    throw new Error(error.friendlyMessage || "Authentication failed.");
  }
};

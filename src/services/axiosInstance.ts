import axios, { type InternalAxiosRequestConfig } from "axios";
import { getUserFromSession } from "../helpers/getUserFromSession";
const http = axios.create();

// Request interceptor — runs before every request leaves the browser
http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const session = getUserFromSession();
  const accessToken = session ? session.access_token : null;

  // read token, attach to header
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config; // must return config or the request won't continue
});

// Response interceptor — runs when a response comes back
http.interceptors.response.use(
  (response) => response, // 2xx — just pass it through
  (error) => {
    // error.response.status tells you what went w
    if (error.response && error.response.status === 401) {
      // If we get a 401, the token is probably invalid/expired. Clear it out.
      sessionStorage.removeItem("user");
      window.location.replace("/login");
      // Optionally, you could also dispatch a logout action here if you have one
    }
    if (error.response && error.response.status === 429) {
      // If we get a 429, the user is being rate-limited. You could show a message or retry after some time.
      return Promise.reject(
        new Error("Too many requests — please wait a moment and try again"),
      );
    }
    return Promise.reject(error); // must re-reject or errors will be swallowed
  },
);

export default http;

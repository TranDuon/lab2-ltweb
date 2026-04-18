/**
 * Fetch JSON model data from the app server (Problem 2).
 * @param {string} url - e.g. "/user/list", "/user/u1", "/photosOfUser/u1"
 * @returns {Promise<unknown>}
 */
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8081").replace(
  /\/$/,
  "",
);

export function fetchModel(url) {
  const requestUrl = `${API_BASE_URL}${url.startsWith("/") ? url : `/${url}`}`;

  return fetch(requestUrl).then(async (response) => {
    if (!response.ok) {
      let message = response.statusText || `HTTP ${response.status}`;

      try {
        const errorPayload = await response.json();
        message = errorPayload.error || errorPayload.message || message;
      } catch {
        // Keep the default message if the response body is not JSON.
      }

      const err = new Error(message);
      err.status = response.status;
      throw err;
    }
    return response.json();
  });
}

export default fetchModel;

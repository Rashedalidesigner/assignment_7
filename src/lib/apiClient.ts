
import { ofetch } from "ofetch";

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

if (!baseURL) {
  throw new Error("NEXT_PUBLIC_BASE_URL is not configured");
}

const apiClient = ofetch.create({
  baseURL,
  credentials: "include",

  onRequest({ options }) {
    if (options.body instanceof FormData) {
      // Let the browser set multipart/form-data and its boundary.
      const headers = new Headers(options.headers);
      headers.delete("Content-Type");
      options.headers = headers;
    } else {
      const headers = new Headers(options.headers);

      if (!headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
      }

      options.headers = headers;
    }
  },
});


export default apiClient;

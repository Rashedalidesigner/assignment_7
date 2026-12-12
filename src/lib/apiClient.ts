
import { ofetch } from "ofetch";

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

if (!baseURL) {
  throw new Error("NEXT_PUBLIC_BASE_URL is not configured");
}

const apiClient = ofetch.create({
  baseURL,
  credentials: "include",

  retry: 0,

  onRequest({ options }) {
    const isFormData =
      typeof FormData !== "undefined" &&
      options.body instanceof FormData;

    const headers = new Headers(options.headers);

    if (isFormData) {
      headers.delete("Content-Type");
    } else if (
      options.body &&
      !headers.has("Content-Type")
    ) {
      headers.set("Content-Type", "application/json");
    }

    options.headers = headers;
  },

  onResponseError({ request, response }) {
    console.error("API Error:", {
      request,
      status: response.status,
      response: response._data,
    });
  },
});

export default apiClient;

import { ofetch } from "ofetch";

const base_url = process.env.Next_PUBLIC_BASE_URL

const apiClient = ofetch.create({
    baseURL:base_url
});

export default apiClient;
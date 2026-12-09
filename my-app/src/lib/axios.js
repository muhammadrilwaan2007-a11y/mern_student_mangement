import axios from 'axios';

const allowedDomains = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: allowedDomains
});

api.interceptors.request.use((config) => {

  const url = new URL(config.url, config.baseURL);

  if (url.origin !== allowedDomains) {
    throw new Error("Domain not allowed");
  }

  return config;
});

export default api;
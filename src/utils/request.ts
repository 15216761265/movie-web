import axios from 'axios';

const request = axios.create({
  baseURL: process.env.TMDB_BASE_URL,
});

request.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    api_key: process.env.TMDB_API_KEY,
  };
  return config;
});

export default request;

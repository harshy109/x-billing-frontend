export const setupInterceptors = (api) => {
  api.interceptors.request.use(
    (config) => {
      // We'll attach JWT token here later
      return config;
    },
    (error) => Promise.reject(error)
  );

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      // Global error handling
      return Promise.reject(error);
    }
  );
};
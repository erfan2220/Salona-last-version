import axios, { AxiosResponse, InternalAxiosRequestConfig } from 'axios';

export const appointmentClient = axios.create({
  baseURL: import.meta.env.VITE_APP_API_URL,
});
export const cardClient = axios.create({
  baseURL: import.meta.env.VITE_CARD_API_URL,
});

const onRequest = (config: InternalAxiosRequestConfig) => {
  // config.withCredentials = true;
  const storedAccounts = localStorage.getItem('accounts');
  if (storedAccounts) {
    const parsedData = JSON.parse(storedAccounts);
    const currentToken = parsedData[parsedData.pointer]?.authToken;
    if (currentToken) config.headers['x-access-tokens'] = currentToken;
  }
  return config;
};
const onResponse = (response: AxiosResponse) => {
  const refreshedToken = response.headers['x-refreshed-token'];
  if (refreshedToken) {
    const storedAccounts = localStorage.getItem('accounts');
    if (storedAccounts) {
      const parsedData = JSON.parse(storedAccounts);
      if (parsedData[parsedData.pointer]) {
        const prevToken = parsedData[parsedData.pointer].authToken;
        if (prevToken !== refreshedToken) {
          parsedData[parsedData.pointer].authToken = refreshedToken;
          localStorage.setItem('accounts', JSON.stringify(parsedData));
        }
      }
    }
  }
  return response;
};

appointmentClient.interceptors.request.use(onRequest, (error) =>
  Promise.reject(error),
);
appointmentClient.interceptors.response.use(onResponse, (error) =>
  Promise.reject(error),
);
cardClient.interceptors.request.use(onRequest, (error) =>
  Promise.reject(error),
);
cardClient.interceptors.response.use(onResponse, (error) =>
  Promise.reject(error),
);

import axios from "axios";

const API_KEY = " 97a2d2453e014f76bd7113920252404";
const BASE_URL = "https://api.weatherapi.com/v1";

export const searchCity = (query) => {
  return axios.get(`${BASE_URL}/search.json`, {
    params: {
      key: API_KEY,
      q: query
    }
  });
};

export const getForecastByCity = (city) => {
  return axios.get(`${BASE_URL}/forecast.json`, {
    params: {
      key: API_KEY,
      q: city,
      days: 7,
      lang: "ru"
    }
  });
};

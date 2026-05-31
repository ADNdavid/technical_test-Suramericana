import axios from './axios';

export async function fetchPortfolio() {
  const response = await axios.get('/portfolio');
  return response.data;
}

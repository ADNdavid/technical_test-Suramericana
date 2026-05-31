import axios from './axios';

export async function fetchContact() {
  const response = await axios.get('/contact');
  return response.data;
}

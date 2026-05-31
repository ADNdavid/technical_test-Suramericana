import axios from './axios';

export async function fetchAboutMe() {
  const response = await axios.get('/about-me');
  return response.data;
}

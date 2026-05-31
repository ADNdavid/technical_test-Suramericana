import axios from './axios';

export async function fetchSkills() {
  const response = await axios.get('/skills');
  return response.data;
}

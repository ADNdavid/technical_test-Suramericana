import axios from './axios';

export async function fetchProjects() {
  const response = await axios.get('/projects?populate=*');
  return response.data;
}

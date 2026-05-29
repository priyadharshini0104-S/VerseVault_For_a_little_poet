import api from './api';

export const getPoems = async () => {
  const { data } = await api.get('/poems');
  return data;
};

export const createPoem = async (payload) => {
  const { data } = await api.post('/poems', payload);
  return data;
};
export const getToken = () => localStorage.getItem('token');

export const saveAuthData = ({ token, user }) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUserFromStorage = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const authHeaders = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
});

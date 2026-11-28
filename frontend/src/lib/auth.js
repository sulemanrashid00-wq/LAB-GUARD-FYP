export function saveAuthData(authData) {
  localStorage.setItem("access_token", authData.access_token);
  localStorage.setItem("token_type", authData.token_type);
  localStorage.setItem("role", authData.role);
}

export function getToken() {
  return localStorage.getItem("access_token");
}

export function clearAuthData() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("token_type");
  localStorage.removeItem("role");
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem("access_token"));
}
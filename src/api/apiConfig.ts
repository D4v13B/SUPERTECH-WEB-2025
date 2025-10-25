const BASE_URL = "https://supertechpma.com/admin/web/";

export function apiFetch(endpoint:string, options = {}) {
  return fetch(BASE_URL + endpoint, options).then((response) => {
    if (!response.ok) {
      throw new Error("Error en la solicitud: " + response.status);
    }
    return response.json();
  });
}

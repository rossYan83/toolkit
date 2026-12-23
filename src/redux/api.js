export const API_URL = "https://connections-api.goit.global";

export async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);
  const body = await response.text();

  if (!response.ok) {
    throw new Error(body || `Request failed with status ${response.status}.`);
  }

  return body ? JSON.parse(body) : null;
}

export function getErrorMessage(error) {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

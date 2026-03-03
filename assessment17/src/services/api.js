//const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function loginApi(email, password) {
  //const res = await fetch
  (
    BASE_URL + import.meta.env.VITE_LOGIN_ENDPOINT,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }
  );

  if (!res.ok) {
    throw new Error("Invalid credentials");
  }

  return res.json(); // { token, expiresIn }
}
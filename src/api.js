// api.js
export const fetchMessage = async () => {
  const res = await fetch("/api/hello");  // ✅ relative URL
  return await res.json();
};

export const sendContact = async (data) => {
  const response = await fetch("http://localhost:1010/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to send");
  }

  return response.json();
};
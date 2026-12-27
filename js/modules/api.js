/**
 * Skickar formuläret till PHP.
 * Fetch skickar till adressen 'backend/api.php'
 * POST = Lämnar data
 * Headers = innehåll
 * JSON.stringify gör objektet till text för att kunna skickas
 * response.json() gör texten till objekt återigen.
 */
export async function postJson(url, data) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}

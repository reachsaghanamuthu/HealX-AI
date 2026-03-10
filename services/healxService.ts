
export async function sendToHealX(message: string) {
  const WEBHOOK_URL = "https://saghana1812.app.n8n.cloud/webhook/healx-ai";
  
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message,
      }),
    });

    if (!response.ok) {
      throw new Error(`Backend returned status ${response.status}`);
    }

    const data = await response.json();

    // Map the n8n 'output' field
    return data.output || "No response received from HealX AI.";
  } catch (error) {
    console.error("Connection error:", error);
    return "Connection error: Unable to reach the HealX AI backend.";
  }
}

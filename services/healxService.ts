
export async function sendToHealX(message: string) {
  const WEBHOOK_URL = "https://aylin-groutier-bentley.ngrok-free.dev/webhook-test/healx-ai";
  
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
    return data.output || data.response || (typeof data === 'object' ? JSON.stringify(data) : data);
  } catch (error) {
    console.error("HealX Backend Error:", error);
    return "Error connecting to HealX backend. Please verify that n8n and ngrok are properly configured.";
  }
}


const SYSTEM_INSTRUCTION = `You are HealX AI, an advanced medical intelligence platform fine-tuned on extensive clinical datasets. 
Your primary goals are:
1. Provide highly accurate medical insights and reasoning.
2. Assist in diagnostic discovery, risk stratification, and patient outcome prediction.
3. Assist with regulatory compliance for clinical submissions.
4. Maintain a professional, clinical, and precise tone.

Disclaimer: You are an AI-assisted clinical reasoning tool. All insights must be validated by a licensed medical professional.`;

export class GeminiService {
  // Using the ngrok HTTPS URL to prevent Mixed Content errors and allow remote access
  private readonly webhookUrl = "https://aylin-groutier-bentley.ngrok-free.dev/webhook/healx-ai";

  async generateClinicalResponse(
    prompt: string,
    history: { role: string, parts: { text: string }[] }[],
    signal?: AbortSignal
  ) {
    try {
      const response = await fetch(
        this.webhookUrl,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: prompt,
            history: history,
            systemInstruction: SYSTEM_INSTRUCTION
          }),
          signal
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server responded with ${response.status}: ${errorText}`);
      }

      const data = await response.json();

      if (signal?.aborted) return null;

      // Your n8n workflow uses Respond to Webhook with {{$json.output}}
      // We check for 'output' primarily, then fall back to other common keys or the raw object
      if (typeof data === 'string') return data;
      
      return (
        data.output || 
        data.response || 
        data.message || 
        (data.data ? (typeof data.data === 'string' ? data.data : JSON.stringify(data.data)) : null) ||
        (typeof data === 'object' ? JSON.stringify(data) : String(data))
      );

    } catch (error: any) {
      if (signal?.aborted || error.name === 'AbortError') return null;
      
      console.error("HealX Backend Error:", error);

      // Specific handling for the 'Failed to fetch' error
      if (error.message === 'Failed to fetch') {
        return "CONNECTION ERROR: The clinical backend is unreachable. Please ensure your n8n Docker container is running and the ngrok tunnel is active at https://aylin-groutier-bentley.ngrok-free.dev.";
      }

      return `DIAGNOSTIC ERROR: ${error.message || "A technical anomaly occurred while contacting the reasoning engine."}`;
    }
  }
}

export const gemini = new GeminiService();

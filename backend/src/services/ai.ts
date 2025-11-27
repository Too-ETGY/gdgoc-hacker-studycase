import "dotenv/config";

const FASTAPI_URL = process.env.FASTAPI_URL!;


export async function auto_description(menuBody:any) {
  try {
    const response = await fetch(`${FASTAPI_URL}/description`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(menuBody),
    });

    // If FastAPI returns error (status 500, etc)
    if (!response.ok) {
      return "Error when generating"; // fallback: empty description
    }

    const json = await response.json();

    if (json.ok) return json.description;

    return "Error when generating"; // fallback
  } catch (err) {
    console.error("AI Description Error:", err);
    return "Error when generating"; // fallback
  }
}

export async function aiSmartQuery(userText: string) {
  try {
    const response = await fetch(`${FASTAPI_URL}/smart-search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: userText }),
    });

    if (!response.ok) {
    //   console.error("AI smart search failed");
      return null;
    }

    const result = await response.json();
    return result.data; // { endpoint, params }
  } catch (err) {
    console.error("AI Error:", err);
    return null;
  }
}


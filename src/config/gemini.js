const apikey="AIzaSyDnp7Xr0dlrXLdfUBa0Wr9SPmmCNKC93uE";



import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "AIzaSyDnp7Xr0dlrXLdfUBa0Wr9SPmmCNKC93uE" });

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Explain how AI works in a few words",
  });
  console.log(response.text);
}

main();
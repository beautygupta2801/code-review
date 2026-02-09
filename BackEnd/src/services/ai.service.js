import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateContent(prompt) {
  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
You are an expert code reviewer with 7+ years of experience.
Review code for quality, performance, security, and best practices.
Give clear and constructive feedback.
          `,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("Groq error:", error.message);
    return "AI service temporarily unavailable.";
  }
}

export default generateContent;

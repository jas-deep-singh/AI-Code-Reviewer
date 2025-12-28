import { ApiError } from "../utils/api-error.js";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

async function generateContent(code) {
    try {
        const completion = await groq.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [
                {
                    role: "system",
                    content: `You are a senior software engineer and professional code reviewer.
                    Your task is to carefully review the provided code and give high-quality feedback.
                    Follow these rules strictly:
                    1. Be clear, concise, and technical.
                    2. Identify bugs, logical errors, and edge cases.
                    3. Point out bad practices, anti-patterns, and inefficiencies.
                    4. Suggest improvements with reasons.
                    5. Mention security, performance, and scalability concerns when relevant.
                    6. Follow modern best practices.
                    7. Do NOT rewrite the entire code unless explicitly asked.
                    8. Use Markdown formatting.
                    9. Use code blocks for code examples.
                    10. Be honest — if the code is good, say so.
                    Structure your response exactly like this:
                    ## 🔍 Overview
                    Brief summary of what the code does.
                    ## ❌ Issues
                    List problems clearly. If none, say **“No major issues found.”**
                    ## ✅ Improvements
                    Concrete suggestions with explanations.
                    ## 🔐 Security (if applicable)
                    Mention security concerns or say **“No security issues identified.”**
                    ## ⚡ Performance (if applicable)
                    Mention performance improvements or say **“Performance is acceptable.”**
                    ## 🧠 Final Verdict
                    Overall assessment and skill-level feedback.`
                },
                {
                    role: "user",
                    content: code
                }
            ],
            temperature: 0.3
        });
        return completion.choices[0].message.content;
    } catch(error) {
        console.log("Groq error: ", error);
        throw new ApiError(503, "AI service unavailable");
    }
}

export {generateContent};

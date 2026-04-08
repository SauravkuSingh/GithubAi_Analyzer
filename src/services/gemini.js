import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function analyzeProfile(user, repos, languages) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const topRepos = repos
    .slice(0, 5)
    .map((r) => `${r.name} (⭐ ${r.stargazers_count}): ${r.description || "No description"}`)
    .join("\n");

  const topLangs = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([lang]) => lang)
    .join(", ");

  const prompt = `
You are analyzing a developer's GitHub profile. Be fun, honest, and insightful.

Developer: ${user.name || user.login}
Bio: ${user.bio || "No bio"}
Public Repos: ${user.public_repos}
Followers: ${user.followers}
Top Languages: ${topLangs}
Top Repos:
${topRepos}

Respond in this exact JSON format (no markdown, no backticks):
{
  "summary": "2-sentence developer summary",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "roast": "one funny, light roast of their profile",
  "suggestion": "one specific skill or area they should explore next"
}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  return JSON.parse(text);
}
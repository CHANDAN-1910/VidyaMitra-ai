const geminiAI =
  require("./geminiService");

const generateCareerPlan =
  async (userData) => {

  const prompt = `
You are a career counselor AI.

Analyze user profile:

Goal: ${userData.goal}
Skills: ${userData.skills.join(", ")}
Weak Areas: ${userData.weakAreas.join(", ")}

Return:
1. Suggested job roles
2. Skill gaps
3. 30-day learning plan
4. Readiness score (0-100)
`;

  const response =
    await geminiAI(prompt);

  return response;
};

module.exports =
  generateCareerPlan;
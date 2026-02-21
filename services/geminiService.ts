import { GoogleGenAI, Type } from "@google/genai";
import { RubricCriterion } from '../types';

// Initialize Gemini
// Note: In a real app, ensure process.env.API_KEY is available.
// For this demo code generation, we assume the environment is set up correctly.
const apiKey = process.env.API_KEY || 'dummy-key'; 
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-3-flash-preview';

interface ValidationResult {
  validity: 'supported' | 'partial' | 'unsupported';
  feedback: string;
}

export const validateGradeExplanation = async (
  rubric: RubricCriterion,
  submissionText: string,
  score: number,
  explanation: string
): Promise<ValidationResult> => {
  if (!explanation || explanation.length < 5) {
    return { validity: 'unsupported', feedback: 'Explanation is too short to validate.' };
  }
  
  // If API key is missing (dev mode), return mock response
  if (apiKey === 'dummy-key') {
     // Simulate network delay
    await new Promise(r => setTimeout(r, 800));
    const random = Math.random();
    if (random > 0.7) return { validity: 'supported', feedback: 'Good reasoning.' };
    if (random > 0.3) return { validity: 'partial', feedback: 'Cite specific evidence.' };
    return { validity: 'unsupported', feedback: 'Reasoning does not match score.' };
  }

  try {
    const prompt = `
      You are an expert grading assistant.
      
      Rubric Criterion: "${rubric.label}" - ${rubric.description} (Max Score: ${rubric.maxScore}).
      Student Submission Excerpt: "${submissionText.slice(0, 1000)}..."
      Professor Assigned Score: ${score}/${rubric.maxScore}
      Professor Explanation: "${explanation}"

      Task: Analyze if the professor's explanation justifies the score based on the submission and rubric.
      
      Return JSON with:
      - validity: "supported" | "partial" | "unsupported"
      - feedback: A short sentence explaining why.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            validity: { type: Type.STRING, enum: ['supported', 'partial', 'unsupported'] },
            feedback: { type: Type.STRING },
          },
          required: ['validity', 'feedback']
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as ValidationResult;
  } catch (error) {
    console.error("Gemini Validation Error", error);
    return { validity: 'partial', feedback: 'AI Validation unavailable.' };
  }
};
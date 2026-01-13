import os
from dotenv import load_dotenv
import google.generativeai as genai


load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

MODEL_NAME = "gemini-2.5-flash"


def generate_wellness_summary(patient_data: dict, prediction: int, probability: float, model_type: str) -> str:
    """
    Generates a human-readable wellness summary using Gemini models.
    Mirrors the style and tone of the Ollama-based wellness assistant.
    This is NOT a medical diagnostic tool.
    """

    # Turn dict into readable text
    data_summary = ", ".join(f"{k}: {v}" for k, v in patient_data.items())

    # Interpret prediction
    risk_label = "Higher Risk" if prediction == 1 else "Lower Risk"

    if model_type.lower() == "heart":
        prompt = f"""
You are a friendly wellness assistant writing a brief personalized heart health summary.
This is NOT a medical report and should NOT make diagnoses.

Patient information: {data_summary}
Model predicted category: {risk_label}
Estimated probability of potential risk: {probability}%

Write a 3–5 sentence summary that:
- References relevant heart health values naturally (blood pressure, cholesterol, chest pain, heart rate, etc.)
- Explains which values are within healthy ranges versus slightly elevated
- Suggests practical wellness habits (balanced diet, physical exercise, stress reduction, hydration, better sleep)
- Sounds human, supportive, and educational
- Avoids medical or diagnostic claims
- Ends with:
"This is an AI-generated wellness summary based on statistical likelihood, not a medical diagnosis. Always consult a certified healthcare professional for medical advice."

Format:
---
Personalized Wellness Summary:
<your text here>
---
"""

    elif model_type.lower() == "kidney":
        prompt = f"""
You are a friendly wellness assistant writing a brief personalized kidney health summary.
This is NOT a medical report and should NOT make diagnoses.

Patient information: {data_summary}
Model predicted category: {risk_label}
Estimated probability of potential risk: {probability}%

Write a 3–5 sentence summary that:
- References kidney-related values (bp, bgr, bu, sc, hemo, pcv, hydration, etc.)
- Notes if values appear slightly elevated or need attention in a non-clinical manner
- Suggests helpful wellness advice (hydration, moderate salt intake, plant-based diet, hydration reminders, sugar moderation, walking, stress management)
- Avoids medical or diagnostic claims
- Avoids words like "diagnose", "treatment", or "disease"
- Ends with the same disclaimer

Format:
---
Personalized Wellness Summary:
<your text here>
---
"""

    else:
        raise ValueError("Invalid model_type. Expected 'heart' or 'kidney'.")

    try:
        model = genai.GenerativeModel(MODEL_NAME)
        response = model.generate_content(prompt)
        
        # Handle empty responses safely
        if not hasattr(response, "text") or not response.text:
            return "Error: No response from Gemini."
        
        return response.text.strip()

    except Exception as e:
        return f"Error generating wellness summary: {e}"

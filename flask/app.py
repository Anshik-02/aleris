from flask import Flask, request, jsonify
import joblib
import pandas as pd

from gemini import generate_wellness_summary


app = Flask(__name__)



kidney_artifact = joblib.load("models/artifacts_kidney.joblib")
kidney_model = kidney_artifact["model"]
kidney_feature_cols = kidney_artifact["feature_cols"]

heart_artifact = joblib.load("models/artifacts_heart.joblib")
heart_model = heart_artifact["model"]
heart_feature_cols = heart_artifact["feature_cols"]

@app.route("/predict_heart", methods=["POST"])
def predict_heart():
    try:
        data = request.get_json()
        df = pd.DataFrame([data], columns=heart_feature_cols)

        probability = heart_model.predict_proba(df)[0][1]
        prediction = int(probability >= 0.5)

        advice = generate_wellness_summary(data, prediction, round(probability * 100, 2), "heart")

        return jsonify({
            "model": "heart_disease",
            "prediction": prediction,
            "probability": f"{round(float(probability) * 100, 2)}%",
            "advice": advice
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400



@app.route("/predict_kidney", methods=["POST"])
def predict_kidney():
    try:
        data = request.get_json()

        for col in ["htn", "dm", "cad"]:
            data[col] = 1 if data[col] == "Yes" else 0


        df = pd.DataFrame([data], columns=kidney_feature_cols)

        probability = kidney_model.predict_proba(df)[0][1]
        prediction = int(probability >= 0.5)

        # advice = generate_wellness_summary(
        #     patient_data=data,
        #     probability=probability,
        #     prediction=prediction,
        #     model_type="kidney"
        # )

        return jsonify({
            "model": "kidney_disease",
            "prediction": prediction,
            "probability": f"{round(float(probability) * 100, 2)}%",
            "advice": "Wellness summary disabled for now"
        })

    except Exception as e:
        return jsonify({"error": str(e), }), 400


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

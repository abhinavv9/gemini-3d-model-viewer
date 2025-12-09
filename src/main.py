import os
from flask import Flask, render_template, jsonify
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

app = Flask(__name__, static_folder='../static', template_folder='../templates')

# Configure Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not found in environment variables")

genai.configure(api_key=GEMINI_API_KEY)

# Initialize Gemini model (example)
# In a real application, you might dynamically select models or prompts
model = genai.GenerativeModel('gemini-pro')

@app.route('/')
def index():
    """Renders the main HTML page."""
    return render_template('index.html')

@app.route('/get-model-data')
def get_model_data():
    """Placeholder endpoint to simulate fetching model data from Gemini."""
    try:
        # In a real scenario, you'd construct a prompt based on user input
        # and get model data (e.g., a GLTF URL, vertices, faces, etc.)
        prompt = "Generate instructions to create a simple cube model for a 3D viewer."
        response = model.generate_content(prompt)
        
        # For demonstration, we'll return a mock response
        # In a real app, you'd parse response.text to extract model details
        mock_model_data = {
            "url": "models/cube.gltf",  # Placeholder for a GLTF file
            "message": "Here are instructions for a cube.",
            "gemini_response": response.text
        }
        return jsonify(mock_model_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # Ensure the static folder exists for model files if needed
    os.makedirs('static/models', exist_ok=True)
    app.run(debug=True)

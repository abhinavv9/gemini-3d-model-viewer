# Build a 3D Gemini Model Viewer with Three.js

This project demonstrates how to integrate Gemini 3's capabilities with Three.js to create an interactive 3D model viewer.

## Features

*   Basic Flask web server setup.
*   Integration with Gemini API (simulated data fetching).
*   Three.js for 3D model rendering.
*   Interactive camera controls (orbit, zoom, pan).
*   Loading GLTF models.

## Prerequisites

*   Python 3.x
*   Node.js and npm
*   Google AI (Gemini) API Key

## Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd gemini-3d-model-viewer
    ```

2.  **Set up Python environment:**
    ```bash
    python -m venv venv
    source venv/bin/activate   # On Windows use `venv\Scripts\activate`
    pip install -r requirements.txt
    ```

3.  **Configure environment variables:**
    Create a `.env` file in the root of the project and add your Gemini API key:
    ```dotenv
    GEMINI_API_KEY=YOUR_GEMINI_API_KEY
    ```
    Replace `YOUR_GEMINI_API_KEY` with your actual key.

4.  **Add a 3D model:**
    Place your `cube.gltf` file (and associated `.bin` and texture files if any) into the `static/models/` directory.

## Running the Application

1.  **Start the Flask development server:**
    ```bash
    python src/main.py
    ```

2.  **Open your browser** and navigate to `http://127.0.0.1:5000/`.

You should see the 3D model loaded and ready for interaction.

## Project Structure

```
gemini-3d-model-viewer/
├── .env
├── requirements.txt
├── src/
│   ├── main.py
│   └── templates/
│       └── index.html
├── static/
│   ├── script.js
│   └── models/
│       └── cube.gltf
├── .gitignore
└── LICENSE
```

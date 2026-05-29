from flask import Flask, request, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

@app.route("/")
def home():
    return "Backend Running Successfully"

@app.route("/upload", methods=["POST"])
def upload_image():

    if "image" not in request.files:
        return jsonify({"message": "No image uploaded"})

    image = request.files["image"]

    image_path = os.path.join(UPLOAD_FOLDER, image.filename)

    image.save(image_path)

    return jsonify({
        "message": "Image uploaded successfully",
        "filename": image.filename
    })

if __name__ == "__main__":
    app.run(debug=True)
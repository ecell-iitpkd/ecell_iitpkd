import os

from flask import Flask, request, jsonify
import yagmail
from flask_cors import CORS
app = Flask(__name__)
CORS(app)
@app.route("/submit", methods=["POST"])

def submit():
    data = request.json  # React sends JSON
    # print(data)
    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    try:
        email_user = os.environ["EMAIL_USER"]
        yag = yagmail.SMTP(email_user, os.environ["EMAIL_PASS"])
        yag.send(
            to=email_user,
            subject=f"New message from {name} \n\n Email:{email}",
            contents=f"Sender: {email}\n\nMessage:\n{message}"
        )
        return jsonify({"status": "success", "msg": "Email sent!"})
    except Exception:
        return jsonify({"status": "error", "msg": "Failed to send email"}), 500


if __name__ == "__main__":
    app.run(port=5174, debug=True)

import os
import requests
from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from dotenv import load_dotenv
from werkzeug.security import check_password_hash, generate_password_hash

load_dotenv()

app = Flask(__name__)
CORS(
    app,
    resources={
        r"/api/*": {
            "origins": ["http://localhost:5173"]
        }
    },
    methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type"]
)

app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL")
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

ADZUNA_APP_ID = os.getenv("ADZUNA_APP_ID")
ADZUNA_API_KEY = os.getenv("ADZUNA_APP_KEY")


@app.route("/")
def home():
    return "JobSphere Backend is Running!"


@app.route("/api/health")
def health():
    try:
        db.session.execute(db.text("SELECT 1"))
        return {
            "status": "success",
            "message": "JobSphere API and MySQL are connected!"
        }
    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }, 500


@app.route("/api/jobs", methods=["GET"])
def get_jobs():
    keyword = request.args.get("keyword", "")
    location = request.args.get("location", "")

    url = "https://api.adzuna.com/v1/api/jobs/in/search/1"

    params = {
        "app_id": ADZUNA_APP_ID,
        "app_key": ADZUNA_API_KEY,
        "results_per_page": 20,
        "what": keyword,
        "where": location
    }

    try:
        response = requests.get(
            url,
            params=params,
            timeout=15
        )

        if response.status_code != 200:
            return jsonify({
                "error": "Unable to fetch jobs",
                "status": response.status_code,
                "details": response.text
            }), response.status_code

        return jsonify(response.json())

    except requests.RequestException as e:
        return jsonify({
            "error": "API request failed",
            "message": str(e)
        }), 500
    # SAVE JOB
@app.route("/api/saved-jobs", methods=["POST", "OPTIONS"])
def save_job():

    if request.method == "OPTIONS":
        return "", 200

    try:
        data = request.get_json()

        user_id = data.get("user_id")
        job_id = data.get("job_id")

        if not user_id or not job_id:
            return jsonify({
                "error": "user_id and job_id are required"
            }), 400

        existing = db.session.execute(
            db.text("""
                SELECT id
                FROM saved_jobs
                WHERE user_id = :user_id
                AND job_id = :job_id
            """),
            {
                "user_id": user_id,
                "job_id": str(job_id)
            }
        ).fetchone()

        if existing:
            return jsonify({
                "status": "success",
                "message": "Job already saved"
            }), 200

        db.session.execute(
            db.text("""
                INSERT INTO saved_jobs
                (
                    user_id,
                    job_id,
                    title,
                    company,
                    location,
                    job_type,
                    salary,
                    description,
                    application_url
                )
                VALUES
                (
                    :user_id,
                    :job_id,
                    :title,
                    :company,
                    :location,
                    :job_type,
                    :salary,
                    :description,
                    :application_url
                )
            """),
            {
                "user_id": user_id,
                "job_id": str(job_id),
                "title": data.get("title"),
                "company": data.get("company"),
                "location": data.get("location"),
                "job_type": data.get("job_type"),
                "salary": data.get("salary"),
                "description": data.get("description"),
                "application_url": data.get("application_url")
            }
        )

        db.session.commit()

        return jsonify({
            "status": "success",
            "message": "Job saved successfully"
        }), 201

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500
# GET SAVED JOBS
@app.route("/api/saved-jobs/<int:user_id>", methods=["GET"])
def get_saved_jobs(user_id):
    try:
        rows = db.session.execute(
            db.text("""
                SELECT
                    id,
                    user_id,
                    job_id,
                    title,
                    company,
                    location,
                    job_type,
                    salary,
                    description,
                    application_url,
                    saved_at
                FROM saved_jobs
                WHERE user_id = :user_id
                ORDER BY saved_at DESC
            """),
            {"user_id": user_id}
        ).mappings().all()

        jobs = []

        for row in rows:
            jobs.append({
                "saved_id": row["id"],
                "job_id": row["job_id"],
                "title": row["title"],
                "company": row["company"],
                "location": row["location"],
                "job_type": row["job_type"],
                "salary": row["salary"],
                "description": row["description"],
                "application_url": row["application_url"],
                "saved_at": (
                    row["saved_at"].isoformat()
                    if row["saved_at"]
                    else None
                )
            })

        return jsonify({
            "status": "success",
            "jobs": jobs
        }), 200

    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500


# DELETE SAVED JOB
@app.route("/api/saved-jobs/<int:saved_id>", methods=["DELETE"])
def delete_saved_job(saved_id):
    try:
        result = db.session.execute(
            db.text("""
                DELETE FROM saved_jobs
                WHERE id = :saved_id
            """),
            {"saved_id": saved_id}
        )

        db.session.commit()

        if result.rowcount == 0:
            return jsonify({
                "error": "Saved job not found"
            }), 404

        return jsonify({
            "status": "success",
            "message": "Job removed from saved jobs"
        }), 200

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500
@app.route("/api/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return jsonify({
                "error": "Email and password are required"
            }), 400

        user = db.session.execute(
            db.text("""
                SELECT id, full_name, email, password_hash, role
                FROM users
                WHERE email = :email
            """),
            {"email": email}
        ).mappings().first()

        if not user:
            return jsonify({
                "error": "Invalid email or password"
            }), 401

        if not check_password_hash(
            user["password_hash"],
            password
        ):
            return jsonify({
                "error": "Invalid email or password"
            }), 401

        return jsonify({
            "status": "success",
            "message": "Login successful",
            "user": {
                "id": user["id"],
                "full_name": user["full_name"],
                "email": user["email"],
                "role": user["role"]
            }
        }), 200

    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500
@app.route("/api/register", methods=["POST"])
def register():
    try:
        data = request.get_json()

        full_name = data.get("full_name")
        email = data.get("email")
        password = data.get("password")

        if not full_name or not email or not password:
            return jsonify({
                "error": "All fields are required"
            }), 400

        existing_user = db.session.execute(
            db.text("""
                SELECT id
                FROM users
                WHERE email = :email
            """),
            {"email": email}
        ).fetchone()

        if existing_user:
            return jsonify({
                "error": "Email already registered"
            }), 409

        password_hash = generate_password_hash(password)

        db.session.execute(
            db.text("""
                INSERT INTO users
                (
                    full_name,
                    email,
                    password_hash,
                    role
                )
                VALUES
                (
                    :full_name,
                    :email,
                    :password_hash,
                    'job_seeker'
                )
            """),
            {
                "full_name": full_name,
                "email": email,
                "password_hash": password_hash
            }
        )

        db.session.commit()

        return jsonify({
            "status": "success",
            "message": "Account created successfully"
        }), 201

    except Exception as e:
        db.session.rollback()

        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500
if __name__ == "__main__":
    app.run(debug=True)

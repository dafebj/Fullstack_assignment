import os
import time
import jwt
from functools import wraps
from flask import request, jsonify, current_app
from werkzeug.security import generate_password_hash, check_password_hash
from models import User
from db import db
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

JWT_SECRET = os.getenv("JWT_SECRET", "dev-secret")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
JWT_EXP_SECONDS = int(os.getenv("JWT_EXP_SECONDS", "3600"))
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", None)


def create_jwt(user_id, email):
    now = int(time.time())
    payload = {
        "sub": user_id,
        "email": email,
        "iat": now,
        "exp": now + JWT_EXP_SECONDS
    }
    token = jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)
    # PyJWT >= 2 returns str
    return token


def decode_jwt(token):
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except Exception:
        return None


def auth_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth = request.headers.get("Authorization", None)
        if not auth or not auth.startswith("Bearer "):
            return jsonify({"msg": "Missing or invalid Authorization header"}), 401
        token = auth.split(" ", 1)[1]
        payload = decode_jwt(token)
        if not payload:
            return jsonify({"msg": "Invalid or expired token"}), 401
        user = User.query.get(payload.get("sub"))
        if not user:
            return jsonify({"msg": "User not found"}), 401
        # attach user to request context if needed
        request.current_user = user
        return f(*args, **kwargs)
    return decorated


# User helpers
def register_user(email, username, password):
    existing = User.query.filter_by(email=email).first()
    if existing:
        return None, "User already exists"
    hashed = generate_password_hash(password)
    user = User(email=email, username=username, password_hash=hashed)
    db.session.add(user)
    db.session.commit()
    return user, None

def login_user(email, password):
    user = User.query.filter_by(email=email).first()
    if not user:
        return None, "User not found"
    if not user.password_hash:
        return None, "User registered via SSO only"
    if not check_password_hash(user.password_hash, password):
        return None, "Invalid credentials"
    return user, None


# Google verify
def verify_google_token(token):
    try:
        idinfo = id_token.verify_oauth2_token(token, google_requests.Request(), GOOGLE_CLIENT_ID)
        # idinfo has keys: 'email', 'email_verified', 'name', 'sub' (google user id)
        return idinfo
    except Exception as e:
        current_app.logger.error("Google token verify failed: %s", str(e))
        return None

def get_or_create_user_from_google(idinfo):
    email = idinfo.get("email")
    if not email:
        return None
    user = User.query.filter_by(email=email).first()
    if not user:
        user = User(email=email, username=idinfo.get("name"), password_hash=None)
        db.session.add(user)
        db.session.commit()
    return user

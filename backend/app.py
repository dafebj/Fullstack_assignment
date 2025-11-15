import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from db import db
from models import User, Product
from auth_utils import register_user, login_user, create_jwt, verify_google_token, get_or_create_user_from_google
from products import bp as products_bp
from external_loader import load_and_store_products
from dotenv import load_dotenv

load_dotenv()

def create_app():
    app = Flask(__name__)
    CORS(app)

    # config
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv("DATABASE_URL")
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    db.init_app(app)

    app.register_blueprint(products_bp)

    @app.get('/')
    def index():
        return jsonify({"msg": "Flask backend running"})

    # Register
    @app.route('/auth/register', methods=['POST'])
    def register():
        data = request.get_json() or {}
        email = data.get('email')
        username = data.get('username')
        password = data.get('password')
        if not email or not password:
            return jsonify({"msg": "email and password required"}), 400
        user, err = register_user(email, username, password)
        if err:
            return jsonify({"msg": err}), 400
        token = create_jwt(user.id, user.email)
        return jsonify({"token": token, "user": user.to_dict()})

    # Login
    @app.route('/auth/login', methods=['POST'])
    def login():
        data = request.get_json() or {}
        email = data.get('email')
        password = data.get('password')
        if not email or not password:
            return jsonify({"msg":"email and password required"}), 400
        user, err = login_user(email, password)
        if err:
            return jsonify({"msg":err}), 401
        token = create_jwt(user.id, user.email)
        return jsonify({"token": token, "user": user.to_dict()})

    # Google Auth - expects the client ID token from Google login
    @app.route('/auth/google', methods=['POST'])
    def google_auth():
        data = request.get_json() or {}
        token = data.get('token')
        if not token:
            return jsonify({"msg":"token is required"}), 400
        idinfo = verify_google_token(token)
        if not idinfo:
            return jsonify({"msg":"Invalid Google token"}), 401
        # create/find user
        user = get_or_create_user_from_google(idinfo)
        token = create_jwt(user.id, user.email)
        return jsonify({"token": token, "user": user.to_dict()})

    # Load external data route
    @app.route('/load-external', methods=['POST'])
    def load_external():
        try:
            inserted = load_and_store_products()
            return jsonify({"inserted": inserted})
        except Exception as e:
            app.logger.error("Error loading external data: %s", str(e))
            return jsonify({"msg": "error", "error": str(e)}), 500

    return app

if __name__ == "__main__":
    app = create_app()
    with app.app_context():
        # create tables
        db.create_all()
    app.run(host="0.0.0.0", port=5001, debug=True)

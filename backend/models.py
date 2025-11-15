from datetime import datetime
from db import db

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(256), unique=True, nullable=False)
    username = db.Column(db.String(150), nullable=True)
    password_hash = db.Column(db.String(512), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {"id": self.id, "email": self.email, "username": self.username}


class Product(db.Model):
    __tablename__ = 'products'
    id = db.Column(db.Integer, primary_key=True)  # local id
    external_id = db.Column(db.Integer, nullable=True)  # id from external API if exists
    title = db.Column(db.String(512), nullable=False)
    price = db.Column(db.Float, nullable=False)
    quantity = db.Column(db.Integer, nullable=False, default=1)
    discountPercentage = db.Column(db.Float, nullable=True, default=0.0)
    total = db.Column(db.Float, nullable=True)
    discountedTotal = db.Column(db.Float, nullable=True)
    cartId = db.Column(db.Integer, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "external_id": self.external_id,
            "title": self.title,
            "price": self.price,
            "quantity": self.quantity,
            "discountPercentage": self.discountPercentage,
            "total": self.total,
            "discountedTotal": self.discountedTotal,
            "cartId": self.cartId
        }

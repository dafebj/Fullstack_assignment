import requests
from models import Product
from db import db
from sqlalchemy.exc import IntegrityError

DUMMY_CARTS_URL = "https://dummyjson.com/carts"

def load_and_store_products():
    """
    Fetch carts, flatten products and store into products table.
    For simplicity: If a product with same external_id & cartId exists, skip.
    """
    resp = requests.get(DUMMY_CARTS_URL, timeout=10)
    resp.raise_for_status()
    data = resp.json()

    inserted = 0
    for cart in data.get("carts", []):
        cart_id = cart.get("id")
        for prod in cart.get("products", []):
            # prod example contains: id, title, price, quantity, total, discountPercentage, discountedPrice etc.
            p = Product(
                external_id = prod.get("id"),
                title = prod.get("title") or prod.get("name") or f"product-{prod.get('id')}",
                price = float(prod.get("price") or 0.0),
                quantity = int(prod.get("quantity") or 1),
                discountPercentage = float(prod.get("discountPercentage") or 0.0),
                total = float(prod.get("total") or 0.0),
                discountedTotal = float(prod.get("discountedTotal") or 0.0),
                cartId = cart_id
            )
            # Avoid duplicates by external_id + cartId
            exists = Product.query.filter_by(external_id=p.external_id, cartId=p.cartId).first()
            if exists:
                continue
            try:
                db.session.add(p)
                db.session.commit()
                inserted += 1
            except IntegrityError:
                db.session.rollback()
                continue
    return inserted

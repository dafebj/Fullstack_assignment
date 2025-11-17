from flask import Blueprint, request, jsonify
from db import db
from models import Product
from auth_utils import auth_required
from sqlalchemy import func, desc

bp = Blueprint('products', __name__, url_prefix='/api')

# Create product
@bp.route('/products', methods=['POST'])
@auth_required
def create_product():
    data = request.get_json() or {}
    required = ['title', 'price', 'quantity']
    for r in required:
        if r not in data:
            return jsonify({"msg": f"{r} is required"}), 400
    p = Product(
        title=data['title'],
        price=float(data['price']),
        quantity=int(data['quantity']),
        discountPercentage=float(data.get('discountPercentage') or 0.0),
        total=float(data.get('total') or (float(data['price']) * int(data['quantity']))),
        discountedTotal=float(data.get('discountedTotal') or 0.0),
        cartId=data.get('cartId')
    )
    db.session.add(p)
    db.session.commit()
    return jsonify({"product": p.to_dict()}), 201

# List products with optional filter
@bp.route('/products', methods=['GET'])
@auth_required
def list_products():
    q = Product.query
    title = request.args.get('title')
    if title:
        q = q.filter(Product.title.ilike(f"%{title}%"))
    
    # pagination
    page = int(request.args.get('page', 1))
    per_page = int(request.args.get('per_page', 100))

    total_count = q.count()  # <-- total number of matching products

    items = q.order_by(Product.id).limit(per_page).offset((page - 1) * per_page).all()
    return jsonify({
        "products": [p.to_dict() for p in items],
        "total": total_count  # <-- send total for frontend pagination
    })

# Get single product
@bp.route('/products/<int:p_id>', methods=['GET'])
@auth_required
def get_product(p_id):
    p = Product.query.get_or_404(p_id)
    return jsonify({"product": p.to_dict()})

# Update
@bp.route('/products/<int:p_id>', methods=['PUT'])
@auth_required
def update_product(p_id):
    p = Product.query.get_or_404(p_id)
    data = request.get_json() or {}
    # update allowed fields
    for field in ['title','price','quantity','discountPercentage','total','discountedTotal','cartId']:
        if field in data:
            setattr(p, field, data[field])
    db.session.commit()
    return jsonify({"product": p.to_dict()})

# Delete
@bp.route('/products/<int:p_id>', methods=['DELETE'])
@auth_required
def delete_product(p_id):
    p = Product.query.get_or_404(p_id)
    db.session.delete(p)
    db.session.commit()
    return jsonify({"msg": "deleted"}), 200

# Analytics endpoint
@bp.route('/analytics', methods=['GET'])
@auth_required
def analytics():
    # Total amount before discount: sum(total) or price*quantity
    total_before = db.session.query(func.sum((Product.price * Product.quantity))).scalar() or 0.0
    # Total after discount: sum(discountedTotal) if stored else compute price*quantity * (1 - discountPercentage/100)
    total_after = db.session.query(func.sum(Product.discountedTotal)).scalar()
    if total_after is None:
        # compute fallback
        total_after = 0.0
        prods = Product.query.all()
        for pr in prods:
            dp = (pr.price * pr.quantity) * (1 - (pr.discountPercentage or 0.0) / 100.0)
            total_after += dp

    avg_discount = db.session.query(func.avg(Product.discountPercentage)).scalar() or 0.0

    # Most expensive product (by unit price)
    most_expensive = Product.query.order_by(Product.price.desc()).first()
    cheapest = Product.query.order_by(Product.price.asc()).first()
    # Product with highest discount percentage
    highest_discount = Product.query.order_by(Product.discountPercentage.desc()).first()
    total_quantity = db.session.query(func.sum(Product.quantity)).scalar() or 0
    unique_products = db.session.query(func.count(func.distinct(Product.title))).scalar() or 0

    return jsonify({
        "total_before_discount": float(total_before),
        "total_after_discount": float(total_after),
        "average_discount_percentage": float(avg_discount),
        "most_expensive_product": most_expensive.to_dict() if most_expensive else None,
        "cheapest_product": cheapest.to_dict() if cheapest else None,
        "product_with_highest_discount": highest_discount.to_dict() if highest_discount else None,
        "total_quantity": int(total_quantity),
        "unique_product_count": int(unique_products)
    })

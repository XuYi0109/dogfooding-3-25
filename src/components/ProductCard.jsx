import { FaStar, FaShoppingCart, FaHeart } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-badges">
          {product.isNew && <span className="badge badge-new">新品</span>}
          {product.discount && <span className="badge badge-discount">-{product.discount}%</span>}
        </div>
        <button className="wishlist-btn">
          <FaHeart />
        </button>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className={i < product.rating ? 'star-filled' : 'star-empty'} />
          ))}
          <span className="rating-count">({product.reviews})</span>
        </div>
        <div className="product-footer">
          <div className="product-price">
            {product.oldPrice && <span className="old-price">¥{product.oldPrice}</span>}
            <span className="current-price">¥{product.price}</span>
          </div>
          <button className="add-to-cart-btn">
            <FaShoppingCart />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

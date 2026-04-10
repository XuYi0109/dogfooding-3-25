import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaLinkedin } from 'react-icons/fa6';
import LightingSection from './LightingSection';
import ProductSlider from './ProductSlider';
import SocialFollow from './SocialFollow';
import './KitchenProducts.css';

const kitchenProducts = [
  {
    id: 1,
    name: '现代简约抽油烟机',
    description: '超静音设计，强劲吸力，智能感应控制',
    price: 2999,
    oldPrice: 3599,
    category: '油烟机',
    rating: 5,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=500&h=400&fit=crop',
    isNew: true,
    discount: 17,
  },
  {
    id: 2,
    name: '嵌入式电磁灶',
    description: '九段火力精准控制，童锁保护，易清洁面板',
    price: 1899,
    category: '灶具',
    rating: 4,
    reviews: 96,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop',
    isNew: false,
  },
  {
    id: 3,
    name: '智能消毒柜',
    description: '紫外线+臭氧双重消毒，智能恒温烘干',
    price: 1599,
    oldPrice: 1999,
    category: '消毒柜',
    rating: 5,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=500&h=400&fit=crop',
    isNew: false,
    discount: 20,
  },
  {
    id: 4,
    name: '嵌入式烤箱',
    description: '多功能蒸烤一体，精准温控，智能菜谱',
    price: 4599,
    category: '烤箱',
    rating: 5,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=500&h=400&fit=crop',
    isNew: true,
  },
  {
    id: 5,
    name: '不锈钢水槽',
    description: '304食品级不锈钢，大容量单槽设计',
    price: 899,
    category: '水槽',
    rating: 4,
    reviews: 187,
    image: 'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?w=500&h=400&fit=crop',
    isNew: false,
  },
  {
    id: 6,
    name: '厨房垃圾处理器',
    description: '智能研磨，环保节能，除味抗菌',
    price: 1299,
    oldPrice: 1599,
    category: '处理器',
    rating: 4,
    reviews: 73,
    image: 'https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=500&h=400&fit=crop',
    isNew: false,
    discount: 19,
  },
];

const KitchenProducts = () => {
  return (
    <div className="kitchen-products">
      <header className="kitchen-header">
        <div className="header-content">
          <div className="brand-badge">
            <span>KitchenGlow</span>
          </div>
          <h1 className="main-title">品质厨房 美好生活</h1>
          <p className="main-subtitle">
            精选全球优质厨房家电，为您打造梦想厨房
          </p>
          <div className="header-actions">
            <button className="btn-primary">了解更多</button>
            <button className="btn-secondary">联系咨询</button>
          </div>
        </div>
        <div className="header-decoration">
          <div className="decoration-circle circle-1"></div>
          <div className="decoration-circle circle-2"></div>
          <div className="decoration-circle circle-3"></div>
        </div>
      </header>

      <LightingSection />

      <ProductSlider
        products={kitchenProducts}
        title="热门产品"
        subtitle="Hot Products"
      />

      <SocialFollow />

      <footer className="kitchen-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">KitchenGlow</span>
            <p className="footer-tagline">让每一次烹饪都成为享受</p>
          </div>
          <div className="footer-social">
            <a href="#" className="social-link"><FaFacebookF /></a>
            <a href="#" className="social-link"><FaInstagram /></a>
            <a href="#" className="social-link"><FaTwitter /></a>
            <a href="#" className="social-link"><FaYoutube /></a>
            <a href="#" className="social-link"><FaLinkedin /></a>
          </div>
          <p className="footer-copyright">
            © 2024 KitchenGlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default KitchenProducts;

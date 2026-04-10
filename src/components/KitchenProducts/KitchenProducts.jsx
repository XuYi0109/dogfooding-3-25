import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { 
  FaLightbulb, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaPinterestP,
  FaYoutube,
  FaHeart,
  FaStar,
  FaHome,
  FaSun,
  FaMoon
} from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './KitchenProducts.css';

const KitchenProducts = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const interiorLighting = [
    {
      id: 1,
      name: '现代吊灯',
      description: '优雅的厨房岛台照明解决方案',
      price: '¥1,299',
      image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=300&fit=crop',
      specs: ['LED节能', '可调光', '现代设计'],
      rating: 4.8
    },
    {
      id: 2,
      name: '嵌入式筒灯',
      description: '简约大方的天花板照明',
      price: '¥399',
      image: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400&h=300&fit=crop',
      specs: ['超薄设计', '防眩光', '长寿命'],
      rating: 4.6
    },
    {
      id: 3,
      name: '橱柜灯带',
      description: '厨房操作台面专用照明',
      price: '¥199',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
      specs: ['感应开关', 'USB充电', '磁吸安装'],
      rating: 4.7
    },
    {
      id: 4,
      name: '水晶吊灯',
      description: '奢华典雅的餐厅照明',
      price: '¥2,599',
      image: 'https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?w=400&h=300&fit=crop',
      specs: ['施华洛世奇水晶', '遥控调光', '奢华设计'],
      rating: 4.9
    }
  ];

  const exteriorLighting = [
    {
      id: 5,
      name: '户外壁灯',
      description: '防水防尘的户外照明',
      price: '¥599',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      specs: ['IP65防水', '感应功能', '太阳能供电'],
      rating: 4.5
    },
    {
      id: 6,
      name: '庭院灯柱',
      description: '花园和露台装饰照明',
      price: '¥899',
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&h=300&fit=crop',
      specs: ['复古设计', '节能LED', '耐候材质'],
      rating: 4.4
    },
    {
      id: 7,
      name: '景观投光灯',
      description: '户外景观重点照明',
      price: '¥459',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      specs: ['RGB变色', '远程控制', '防水设计'],
      rating: 4.6
    },
    {
      id: 8,
      name: '门廊吊灯',
      description: '温馨迎宾入口照明',
      price: '¥749',
      image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=300&fit=crop',
      specs: ['经典造型', ' dusk-to-dawn', '防锈处理'],
      rating: 4.7
    }
  ];

  const allProducts = [...interiorLighting, ...exteriorLighting];

  const getFilteredProducts = () => {
    if (activeCategory === 'interior') return interiorLighting;
    if (activeCategory === 'exterior') return exteriorLighting;
    return allProducts;
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <FaStar 
        key={index} 
        className={`star ${index < Math.floor(rating) ? 'filled' : ''}`} 
      />
    ));
  };

  return (
    <div className="kitchen-products">
      <header className="products-header">
        <div className="header-content">
          <h1>厨房照明产品展示</h1>
          <p className="subtitle">为您的厨房空间带来光明与温暖</p>
        </div>
        <div className="header-decoration">
          <FaLightbulb className="bulb-icon" />
        </div>
      </header>

      <section className="category-filter">
        <button 
          className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          <FaHome /> 全部产品
        </button>
        <button 
          className={`filter-btn ${activeCategory === 'interior' ? 'active' : ''}`}
          onClick={() => setActiveCategory('interior')}
        >
          <FaSun /> 内部照明
        </button>
        <button 
          className={`filter-btn ${activeCategory === 'exterior' ? 'active' : ''}`}
          onClick={() => setActiveCategory('exterior')}
        >
          <FaMoon /> 外部照明
        </button>
      </section>

      <section className="products-slider-section">
        <div className="slider-container w-70">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="products-swiper"
          >
            {getFilteredProducts().map((product) => (
              <SwiperSlide key={product.id}>
                <div className="product-card">
                  <div className="product-image-wrapper">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-image"
                    />
                    <div className="product-overlay">
                      <FaHeart className="wishlist-icon" />
                    </div>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-rating">
                      {renderStars(product.rating)}
                      <span className="rating-value">{product.rating}</span>
                    </div>
                    <div className="product-specs">
                      {product.specs.map((spec, index) => (
                        <span key={index} className="spec-tag">{spec}</span>
                      ))}
                    </div>
                    <div className="product-footer">
                      <span className="product-price">{product.price}</span>
                      <button className="add-to-cart-btn">加入购物车</button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="lighting-features">
        <div className="feature-card interior">
          <div className="feature-icon">
            <FaSun />
          </div>
          <h2>内部照明</h2>
          <p>为您的厨房空间提供温馨舒适的照明解决方案，从吊灯到橱柜灯，满足各种需求。</p>
          <ul className="feature-list">
            <li>厨房岛台吊灯</li>
            <li>嵌入式筒灯</li>
            <li>橱柜操作灯</li>
            <li>餐厅氛围灯</li>
          </ul>
        </div>
        <div className="feature-card exterior">
          <div className="feature-icon">
            <FaMoon />
          </div>
          <h2>外部照明</h2>
          <p>户外照明产品为您的厨房延伸空间增添安全与美感，打造完美的户外用餐环境。</p>
          <ul className="feature-list">
            <li>户外壁灯</li>
            <li>庭院装饰灯</li>
            <li>景观投光灯</li>
            <li>门廊迎宾灯</li>
          </ul>
        </div>
      </section>

      <section className="social-follow">
        <div className="social-content">
          <h2>关注我们</h2>
          <p>在社交媒体上关注我们，获取最新产品资讯、设计灵感和独家优惠！</p>
          <div className="social-icons">
            <a href="#" className="social-icon facebook" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" className="social-icon twitter" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" className="social-icon instagram" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" className="social-icon pinterest" aria-label="Pinterest">
              <FaPinterestP />
            </a>
            <a href="#" className="social-icon youtube" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
          <p className="social-cta">加入我们的社区，分享您的厨房照明故事！</p>
        </div>
      </section>

      <footer className="products-footer">
        <p>© 2026 厨房照明产品展示. 用心照亮每一个厨房.</p>
      </footer>
    </div>
  );
};

export default KitchenProducts;

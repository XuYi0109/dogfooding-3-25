import { FaLightbulb, FaHome, FaSun, FaMoon, FaRegLightbulb } from 'react-icons/fa';
import './LightingSection.css';

const LightingSection = () => {
  const lightingCategories = [
    {
      id: 1,
      icon: <FaHome />,
      title: '吊灯系列',
      description: '优雅的吊灯设计，为厨房岛台和餐桌提供集中照明',
      features: ['可调光设计', '现代简约风格', 'LED节能光源'],
      image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&h=400&fit=crop',
    },
    {
      id: 2,
      icon: <FaRegLightbulb />,
      title: '橱柜灯带',
      description: '隐藏式橱柜照明，提供柔和的工作台面照明',
      features: ['触摸开关', 'USB充电', '磁吸安装'],
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
    },
    {
      id: 3,
      icon: <FaSun />,
      title: '射灯系统',
      description: '轨道射灯和嵌入式射灯，突出展示区域照明',
      features: ['360°旋转', '多角度调节', '高显色指数'],
      image: 'https://images.unsplash.com/photo-1540932296774-3ed6d23f9b58?w=600&h=400&fit=crop',
    },
    {
      id: 4,
      icon: <FaMoon />,
      title: '氛围灯带',
      description: '智能RGB灯带，营造温馨的厨房氛围',
      features: ['APP控制', '1600万色', '音乐律动'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
    },
  ];

  return (
    <section className="lighting-section">
      <div className="lighting-header">
        <div className="lighting-icon-wrapper">
          <FaLightbulb className="lighting-main-icon" />
        </div>
        <span className="section-label">照明解决方案</span>
        <h2 className="lighting-title">内外照明产品系列</h2>
        <p className="lighting-description">
          从功能照明到氛围营造，我们提供全方位的厨房照明解决方案，
          让您的厨房既实用又充满温馨氛围
        </p>
      </div>

      <div className="lighting-grid">
        {lightingCategories.map((category) => (
          <div key={category.id} className="lighting-card">
            <div className="lighting-card-image">
              <img src={category.image} alt={category.title} />
              <div className="lighting-card-overlay">
                <div className="lighting-icon">{category.icon}</div>
              </div>
            </div>
            <div className="lighting-card-content">
              <h3 className="lighting-card-title">{category.title}</h3>
              <p className="lighting-card-description">{category.description}</p>
              <ul className="lighting-features">
                {category.features.map((feature, index) => (
                  <li key={index} className="lighting-feature-item">
                    <span className="feature-dot"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="lighting-explore-btn">
                探索系列
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LightingSection;

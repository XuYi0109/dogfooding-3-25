import { FaFacebookF, FaInstagram, FaTwitter, FaPinterest, FaYoutube, FaTiktok } from 'react-icons/fa6';
import './SocialFollow.css';

const SocialFollow = () => {
  const socialLinks = [
    {
      id: 1,
      icon: <FaInstagram />,
      name: 'Instagram',
      handle: '@kitchen_glow',
      followers: '125K',
      color: '#E4405F',
      url: '#',
    },
    {
      id: 2,
      icon: <FaFacebookF />,
      name: 'Facebook',
      handle: 'KitchenGlow Official',
      followers: '89K',
      color: '#1877F2',
      url: '#',
    },
    {
      id: 3,
      icon: <FaPinterest />,
      name: 'Pinterest',
      handle: 'KitchenGlow',
      followers: '67K',
      color: '#BD081C',
      url: '#',
    },
    {
      id: 4,
      icon: <FaTwitter />,
      name: 'Twitter',
      handle: '@kitchen_glow',
      followers: '45K',
      color: '#1DA1F2',
      url: '#',
    },
    {
      id: 5,
      icon: <FaYoutube />,
      name: 'YouTube',
      handle: 'KitchenGlow Channel',
      followers: '234K',
      color: '#FF0000',
      url: '#',
    },
    {
      id: 6,
      icon: <FaTiktok />,
      name: 'TikTok',
      handle: '@kitchenglow',
      followers: '178K',
      color: '#000000',
      url: '#',
    },
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
  ];

  return (
    <section className="social-follow-section">
      <div className="social-content">
        <div className="social-header">
          <span className="social-label">加入社区</span>
          <h2 className="social-title">关注我们</h2>
          <p className="social-description">
            与全球超过 <strong>738,000</strong> 位厨房爱好者一起，
            获取最新产品资讯、设计灵感和独家优惠
          </p>
        </div>

        <div className="social-links-grid">
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              className="social-card"
              style={{ '--social-color': social.color }}
            >
              <div className="social-icon-wrapper" style={{ backgroundColor: social.color }}>
                {social.icon}
              </div>
              <div className="social-info">
                <span className="social-name">{social.name}</span>
                <span className="social-handle">{social.handle}</span>
                <span className="social-followers">{social.followers} 粉丝</span>
              </div>
              <div className="social-arrow">→</div>
            </a>
          ))}
        </div>

        <div className="social-gallery">
          <h3 className="gallery-title">#KitchenGlow 社区精选</h3>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div key={index} className="gallery-item">
                <img src={image} alt={`Community ${index + 1}`} />
                <div className="gallery-overlay">
                  <span className="gallery-icon">♥</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="newsletter-box">
          <div className="newsletter-content">
            <h3 className="newsletter-title">订阅我们的通讯</h3>
            <p className="newsletter-text">
              获取独家优惠、新品发布和厨房设计灵感，直接发送到您的邮箱
            </p>
          </div>
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="输入您的邮箱地址"
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-btn">
              订阅
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SocialFollow;

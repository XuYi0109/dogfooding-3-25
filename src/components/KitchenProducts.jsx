import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { FaLightbulb, FaInstagram, FaFacebook, FaTwitter, FaPinterest, FaYoutube, FaArrowRight, FaStar, FaCheckCircle } from 'react-icons/fa';

const KitchenProducts = () => {
  const lightingProducts = [
    {
      id: 1,
      name: '现代嵌入式筒灯',
      category: '内部照明',
      price: '¥299',
      rating: 4.8,
      image: 'https://picsum.photos/id/1060/600/400',
      features: ['3000K 暖光', 'IP44 防水', '节能 LED']
    },
    {
      id: 2,
      name: '橱柜下感应灯带',
      category: '内部照明',
      price: '¥199',
      rating: 4.9,
      image: 'https://picsum.photos/id/1062/600/400',
      features: ['人体感应', '可调亮度', 'USB 充电']
    },
    {
      id: 3,
      name: '厨房吊灯三头',
      category: '内部照明',
      price: '¥899',
      rating: 4.7,
      image: 'https://picsum.photos/id/1061/600/400',
      features: ['高度可调', 'E27 接口', '工业风设计']
    },
    {
      id: 4,
      name: '户外壁灯防水',
      category: '外部照明',
      price: '¥459',
      rating: 4.6,
      image: 'https://picsum.photos/id/1057/600/400',
      features: ['IP65 防水', '太阳能供电', '光感控制']
    },
    {
      id: 5,
      name: '吸顶式厨房灯',
      category: '内部照明',
      price: '¥599',
      rating: 4.8,
      image: 'https://picsum.photos/id/1058/600/400',
      features: ['无极调光', '遥控控制', '护眼无频闪']
    },
    {
      id: 6,
      name: '庭院地埋灯',
      category: '外部照明',
      price: '¥159',
      rating: 4.5,
      image: 'https://picsum.photos/id/1059/600/400',
      features: ['IP67 防水', '抗压设计', '七彩变色']
    }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: '奢华水晶吊灯系列',
      tag: '新品首发',
      image: 'https://picsum.photos/id/1067/800/500'
    },
    {
      id: 2,
      name: '智能照明系统套装',
      tag: '热销爆款',
      image: 'https://picsum.photos/id/1068/800/500'
    },
    {
      id: 3,
      name: '北欧风原木灯具',
      tag: '限时特惠',
      image: 'https://picsum.photos/id/1069/800/500'
    },
    {
      id: 4,
      name: '工业风铁艺灯系列',
      tag: '人气推荐',
      image: 'https://picsum.photos/id/1070/800/500'
    },
    {
      id: 5,
      name: '现代简约吸顶灯',
      tag: '店长推荐',
      image: 'https://picsum.photos/id/1071/800/500'
    },
    {
      id: 6,
      name: 'LED护眼台灯系列',
      tag: '特惠秒杀',
      image: 'https://picsum.photos/id/1072/800/500'
    }
  ];

  const socialLinks = [
    { icon: FaInstagram, name: 'Instagram', color: 'hover:text-pink-500', followers: '128K' },
    { icon: FaFacebook, name: 'Facebook', color: 'hover:text-blue-600', followers: '89K' },
    { icon: FaTwitter, name: 'Twitter', color: 'hover:text-blue-400', followers: '56K' },
    { icon: FaPinterest, name: 'Pinterest', color: 'hover:text-red-600', followers: '203K' },
    { icon: FaYoutube, name: 'YouTube', color: 'hover:text-red-500', followers: '45K' }
  ];

  return (
    <div className="min-h-screen bg-neutral">
      <header className="bg-secondary text-white py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FaLightbulb className="text-4xl text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Kitchen Lights</h1>
          </div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            打造您梦想中的厨房照明方案，从内部氛围到外部景观，我们提供专业的照明解决方案
          </p>
        </div>
      </header>

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="mx-auto" style={{ width: '70%', maxWidth: '1200px', minWidth: '300px' }}>
            <h2 className="text-3xl font-bold text-center mb-10 text-secondary">
              精选产品系列
            </h2>
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
              style={{ width: '100%', padding: '10px 10px 50px 10px' }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 2,
                  spaceBetween: 30,
                },
              }}
            >
              {featuredProducts.map((product) => (
                <SwiperSlide key={product.id}>
                  <div className="relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer" style={{ height: '280px' }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src = 'https://picsum.photos/800/500';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <span className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                      {product.tag}
                    </span>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-white text-xl font-bold mb-2">{product.name}</h3>
                      <button className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300">
                        查看详情 <FaArrowRight />
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-4">照明产品分类</h2>
            <p className="text-gray-600">专业的厨房照明解决方案，满足您的各种需求</p>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-secondary mb-8 flex items-center gap-3">
              <span className="w-2 h-10 bg-primary rounded-full"></span>
              内部照明
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {lightingProducts.filter(p => p.category === '内部照明').map((product) => (
                <div key={product.id} className="bg-neutral rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                  <div className="relative overflow-hidden h-56">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.target.src = 'https://picsum.photos/600/400';
                      }}
                    />
                    <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
                      <FaStar className="text-yellow-400" />
                      <span className="text-sm font-semibold">{product.rating}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-secondary mb-2">{product.name}</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.features.map((feature, idx) => (
                        <span key={idx} className="flex items-center gap-1 text-sm text-gray-600 bg-white px-2 py-1 rounded-lg">
                          <FaCheckCircle className="text-green-500 text-xs" />
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">{product.price}</span>
                      <button className="bg-secondary text-white px-6 py-2 rounded-full hover:bg-primary transition-colors duration-300">
                        加入购物车
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-secondary mb-8 flex items-center gap-3">
              <span className="w-2 h-10 bg-primary rounded-full"></span>
              外部照明
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {lightingProducts.filter(p => p.category === '外部照明').map((product) => (
                <div key={product.id} className="bg-neutral rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                  <div className="relative overflow-hidden h-56">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.target.src = 'https://picsum.photos/600/400';
                      }}
                    />
                    <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
                      <FaStar className="text-yellow-400" />
                      <span className="text-sm font-semibold">{product.rating}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-secondary mb-2">{product.name}</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.features.map((feature, idx) => (
                        <span key={idx} className="flex items-center gap-1 text-sm text-gray-600 bg-white px-2 py-1 rounded-lg">
                          <FaCheckCircle className="text-green-500 text-xs" />
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">{product.price}</span>
                      <button className="bg-secondary text-white px-6 py-2 rounded-full hover:bg-primary transition-colors duration-300">
                        加入购物车
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-secondary to-dark">
        <div className="container mx-auto px-6 text-center max-w-6xl">
          <h2 className="text-3xl font-bold text-white mb-4">关注我们</h2>
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto">
            关注我们的社交媒体，获取最新产品资讯、设计灵感和独家优惠
          </p>
          <div className="flex justify-center flex-wrap gap-8">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href="#"
                className="flex flex-col items-center gap-3 group"
              >
                <div className={`w-16 h-16 rounded-full bg-white/10 flex items-center justify-center
                  transition-all duration-300 group-hover:bg-white group-hover:scale-110`}>
                  <social.icon className={`text-2xl text-white transition-colors duration-300 
                    group-hover:text-secondary ${social.color}`} />
                </div>
                <span className="text-white font-medium">{social.name}</span>
                <span className="text-primary text-sm">{social.followers} 关注者</span>
              </a>
            ))}
          </div>
          <div className="mt-12 p-8 bg-white/5 rounded-2xl backdrop-blur-sm max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-4">订阅我们的新闻通讯</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="输入您的邮箱地址"
                className="flex-1 px-6 py-3 rounded-full border-none outline-none text-gray-700"
              />
              <button className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-accent transition-colors duration-300">
                立即订阅
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dark py-8 text-center text-gray-400">
        <div className="flex items-center justify-center gap-2 mb-4">
          <FaLightbulb className="text-primary" />
          <span className="text-white font-bold">Kitchen Lights</span>
        </div>
        <p>&copy; 2024 Kitchen Lights. 保留所有权利。</p>
      </footer>
    </div>
  );
};

export default KitchenProducts;

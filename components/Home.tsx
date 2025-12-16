import React from 'react';

const SwimmingCreature: React.FC<{ image: string, animationClass: string, sizeClass: string, initialPosition: string, style?: React.CSSProperties }> = ({ image, animationClass, sizeClass, initialPosition, style }) => {
  return (
    <div className={`absolute ${initialPosition} ${sizeClass} will-change-transform`} style={style}>
      <img src={image} alt="swimming creature" className={`-scale-x-100 ${animationClass}`} />
    </div>
  );
};

const Home: React.FC = () => {
  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#007BFF] to-[#004a99]">
      {/* 水中の泡 */}
      {[...Array(20)].map((_, i) => (
        <div key={i} className="absolute rounded-full bg-white/20 animate-pulse" style={{
          left: `${Math.random() * 100}%`,
          bottom: `${Math.random() * 100}%`,
          width: `${Math.random() * 10 + 2}px`,
          height: `${Math.random() * 10 + 2}px`,
          animationDelay: `${Math.random() * 5}s`,
        }}></div>
      ))}

      <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 p-4">
        <h1 className="text-5xl md:text-7xl font-display text-shadow text-center text-[#FFD700]">マイ水槽</h1>
        <p className="mt-4 text-lg text-center text-white/90">集めたエビたちが泳いでるよ！</p>
      </div>

      {/* 泳ぐ生き物たち */}
      <SwimmingCreature image="https://static.wixstatic.com/media/880d39_b54ea7029ce44528a1fb8919b3576b47~mv2.png/v1/crop/x_67,y_133,w_456,h_537/fill/w_547,h_642,al_c,lg_1,q_85,enc_avif,quality_auto/1Eric%20Aubri.png" animationClass="animate-swim1" sizeClass="w-32 h-24" initialPosition="top-[10%] -left-32" />
      <SwimmingCreature image="https://article-image-ix.nikkei.com/https%3A%2F%2Fimgix-proxy.n8s.jp%2FDSXMZO6501836015102020CE0001-PN1-2.jpg?s=28683dd61f631103294d87caddc9b65b" animationClass="animate-swim2" sizeClass="w-28 h-20" initialPosition="top-[50%] -left-28" />
      <SwimmingCreature image="https://crayonimg.e-shops.jp/cms-dimg/1129065/975537/550_368.jpg" animationClass="animate-swim1" sizeClass="w-40 h-28" initialPosition="top-[70%] -left-40" style={{animationDelay: '10s'}} />
      <SwimmingCreature image="https://ishigaki-asobi.com/wp-content/uploads/2024/10/image_fx_-12.png" animationClass="animate-swim2" sizeClass="w-36 h-24" initialPosition="top-[30%] -left-36" style={{animationDelay: '5s'}} />
      <SwimmingCreature image="https://www.kyorin-net.co.jp/topics/img/webp/to36_img_01.webp" animationClass="animate-swim1" sizeClass="w-32 h-24" initialPosition="top-[85%] -left-32" style={{animationDelay: '15s'}} />


       {/* 海底 */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#002f66] to-transparent"></div>
    </div>
  );
};

export default Home;

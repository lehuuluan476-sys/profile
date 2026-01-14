
import React, { useEffect, useState } from 'react';
import { Database, LinkItem } from '../types';
import { storageService } from '../services/storageService';

interface GuestProfileProps {
  db: Database;
}

const FBLogo = () => (
  <svg className="w-8 h-8 md:w-12 md:h-12 fill-white" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TikTokLogo = () => (
  <svg className="w-8 h-8 md:w-12 md:h-12 fill-white" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const GuestProfile: React.FC<GuestProfileProps> = ({ db }) => {
  const { profile, links } = db;
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
  }, []);

  const handleLinkClick = (link: LinkItem) => {
    storageService.incrementClick(link.id);
    window.open(link.url, '_blank');
  };

  return (
    <div className="min-h-screen px-4 md:px-8 py-10 md:py-24 max-w-7xl mx-auto space-y-24 md:space-y-40">
      
      {/* --- HERO SECTION --- */}
      <section className="flex flex-row items-center justify-between gap-6 md:gap-20 min-h-[50vh] md:min-h-[70vh] mobile-side-by-side">
        
        {/* INFO LEFT */}
        <div className="flex-[2] space-y-4 md:space-y-12 text-left">
          <div className="space-y-1 md:space-y-4">
            <span className={`entry-up inline-block px-3 py-1 rounded-full bg-orange-600/10 text-orange-400 text-[10px] md:text-sm font-semibold tracking-widest uppercase border border-orange-600/20 ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              Ngọn Lửa Sáng Tạo
            </span>
            <h1 className={`text-4xl md:text-8xl lg:text-9xl font-bold italic leading-none tracking-tighter gradient-text entry-up ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              Lê Hữu Luận
            </h1>
          </div>

          <div className="space-y-3 md:space-y-8">
             <div className="space-y-1 md:space-y-3">
                <p className={`text-zinc-500 font-semibold uppercase tracking-widest text-[8px] md:text-sm entry-up ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>Hành trình của một tâm hồn bực rực</p>
                <h2 className={`text-2xl md:text-6xl text-orange-400 font-bold leading-tight ${active ? 'animate-write' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
                  Sinh ngày: 23/10/2007
                </h2>
             </div>
             
             <p className={`text-zinc-300 max-w-lg text-lg md:text-3xl font-medium leading-relaxed entry-up mobile-hide-text ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '1.2s' }}>
                "Trong nhịp đập hối hả của thế giới số, mình tìm thấy niềm kiêu hãnh qua từng dòng code rực cháy. Là một sinh viên Kỹ thuật phần mềm tại <span className="text-white font-bold border-b-2 border-orange-500">Đại Học Gia Định</span>, mình không chỉ xây dựng phần mềm, mình đang dệt nên những giấc mơ bằng ngọn lửa nhiệt huyết của tuổi trẻ."
             </p>
          </div>

          <div className={`flex flex-wrap gap-4 md:gap-12 entry-up ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '1.4s' }}>
            <div className="space-y-1">
                <span className="text-[8px] md:text-sm font-bold text-orange-600 uppercase tracking-widest">Thiên mệnh</span>
                <p className="text-white text-xl md:text-4xl font-bold">Thiên Bình</p>
            </div>
            <div className="space-y-1 border-l border-white/10 pl-4 md:pl-12">
                <span className="text-[8px] md:text-sm font-bold text-orange-600 uppercase tracking-widest">Khóa học</span>
                <p className="text-white text-xl md:text-4xl font-bold">K19 2025...</p>
            </div>
          </div>
        </div>

        {/* FIRE IMAGE RIGHT (Small & Cinematic Fire) */}
        <div className={`flex-1 flex justify-end entry-up ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
            <div className="fire-container group">
                {/* Lớp hào quang lửa tầng tầng lớp lớp */}
                <div className="fire-aura"></div>
                <div className="fire-aura-secondary"></div>
                
                {/* Các hạt lửa bay (giả lập bằng pseudo-elements hoặc components nếu cần, ở đây dùng frame bóng bẩy) */}
                <div className="fire-frame w-32 h-44 md:w-80 md:h-[480px] rounded-[2rem] md:rounded-[4rem] overflow-hidden">
                    <img 
                        src={profile.avatarUrl} 
                        alt={profile.name} 
                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:brightness-125"
                    />
                </div>
                
                {/* Biểu tượng nổi bật */}
                <div className="absolute -top-4 -left-4 md:-top-10 md:-left-10 w-12 h-12 md:w-24 md:h-24 bg-red-600/30 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-2xl md:text-6xl shadow-2xl animate-pulse">
                    🔥
                </div>
            </div>
        </div>
      </section>

      {/* --- DETAILED CARDS --- */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
        
        <div className={`glass-card p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] space-y-4 md:space-y-8 entry-up ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '1.6s' }}>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center text-3xl md:text-5xl">💻</div>
                <h3 className="text-orange-500 font-bold tracking-widest text-xl md:text-2xl uppercase">Dòng Code Rực Cháy</h3>
            </div>
            <p className="text-zinc-300 text-xl md:text-2xl leading-relaxed italic">
                "Tin học là ngôn ngữ của lửa. Mình cháy hết mình trong những đêm trắng, nơi mỗi thuật toán là một ngọn đuốc thắp sáng con đường trở thành một kỹ sư phần mềm thực thụ."
            </p>
        </div>

        <div className={`glass-card p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] space-y-4 md:space-y-8 entry-up ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '1.8s' }}>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-600/20 rounded-2xl flex items-center justify-center text-3xl md:text-5xl">🏀</div>
                <h3 className="text-orange-500 font-bold tracking-widest text-xl md:text-2xl uppercase">Nhịp Đập Rực Lửa</h3>
            </div>
            <p className="text-zinc-300 text-xl md:text-2xl leading-relaxed italic">
                "Bóng rổ là nơi ngọn lửa bền bỉ trong mình được tôi luyện. Từng cú ném, từng bước chạy là một lời khẳng định về ý chí sắt đá và tinh thần đồng đội nồng cháy."
            </p>
        </div>

        <div className={`glass-card p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] space-y-4 md:space-y-8 entry-up ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '2s' }}>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-red-600/20 rounded-2xl flex items-center justify-center text-3xl md:text-5xl">🍜</div>
                <h3 className="text-orange-500 font-bold tracking-widest text-xl md:text-2xl uppercase">Vị Giác Nồng Cháy</h3>
            </div>
            <p className="text-zinc-300 text-xl md:text-2xl leading-relaxed italic">
                "Thưởng thức mì cay là cách mình đối mặt với thử thách. Độ nóng nồng cháy của ớt giúp mình rèn luyện sự tỉnh táo, sẵn sàng 'đốt cháy' mọi khó khăn trong cuộc sống."
            </p>
        </div>
      </section>

      {/* --- LINKS --- */}
      <section className={`max-w-4xl mx-auto space-y-12 md:space-y-20 entry-up ${active ? '' : 'opacity-0'}`} style={{ animationDelay: '2.2s' }}>
        <div className="text-center space-y-4 md:space-y-6">
          <h4 className="text-[10px] md:text-sm font-bold text-orange-600 tracking-[1.5em] uppercase">Connect Gate</h4>
          <h2 className={`text-5xl md:text-9xl font-bold italic text-white uppercase tracking-tighter ${active ? 'animate-write' : ''}`}>Cổng Kết Nối</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {links.map((link, idx) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link)}
              className="w-full glass-card p-8 md:p-12 flex items-center group rounded-[2.5rem] md:rounded-[4rem] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              
              <div className={`w-16 h-16 md:w-24 md:h-24 flex items-center justify-center rounded-[1.2rem] md:rounded-[2rem] mr-6 md:mr-10 transition-all duration-700 group-hover:rotate-12 group-hover:scale-110 shadow-2xl ${idx === 0 ? 'bg-[#1877F2]' : 'bg-black border border-white/10'}`}>
                {idx === 0 ? <FBLogo /> : <TikTokLogo />}
              </div>
              <div className="flex-1 text-left">
                <span className="text-[10px] md:text-sm font-bold text-zinc-500 uppercase tracking-widest mb-1 md:mb-2 block">Xác Minh Chính Chủ</span>
                <h3 className="text-2xl md:text-5xl font-bold italic tracking-wider text-white uppercase group-hover:text-orange-400 transition-colors">
                  {link.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* --- CINEMATIC FOOTER --- */}
      <footer className="pt-32 md:pt-60 pb-20 md:pb-32 text-center relative overflow-hidden">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[45vw] font-bold text-white/[0.012] uppercase italic select-none pointer-events-none">
            LUẬN
         </div>
         <div className="relative z-10 space-y-10 md:space-y-16">
            <p className={`text-4xl md:text-8xl lg:text-[10rem] text-orange-600 opacity-90 ${active ? 'animate-write' : ''}`} style={{ animationDelay: '2.5s' }}>
               "Đốt cháy đam mê, kiến tạo tương lai."
            </p>
            <div className="flex flex-wrap justify-center gap-6 md:gap-16 text-[10px] md:text-lg font-bold text-zinc-600 tracking-[0.8em] md:tracking-[1.2em] uppercase">
               <span>2007 • MMVII</span>
               <span>•</span>
               <span>K19 GDU PRIDE</span>
               <span>•</span>
               <span>SGN FIRE</span>
            </div>
         </div>
      </footer>

      <div className="fixed inset-0 pointer-events-none opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50"></div>
    </div>
  );
};

export default GuestProfile;

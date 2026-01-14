
import { Database, UserProfile } from './types';

export const INITIAL_PROFILE: UserProfile = {
  name: "LÊ HỮU LUẬN",
  username: "luan.le2007",
  bio: "Trong giao điểm của những dòng code logic và nhịp đập hối hả của cuộc sống, mình tìm thấy bản ngã của chính mình. Với mình, mỗi thuật toán không chỉ là những ký tự vô hồn, mà là những nốt nhạc tạo nên bản giao hưởng của tương lai số.",
  avatarUrl: "https://lh3.googleusercontent.com/d/1ye8hOVfvsiDCnV34aoBUY_m-JgtQ7tcO", 
  school: "ĐẠI HỌC GIA ĐỊNH TP.HCM",
  major: "Software Engineering",
  hobbies: [
    "Kiến trúc sư của những giấc mơ số (Tin học)",
    "Bản giao hưởng trên sân bóng rổ",
    "Chinh phục giới hạn vị giác (Mì cay)",
    "Nhịp đập xu hướng thời đại (TikTok)"
  ]
};

export const STORAGE_KEY = 'LUAN_PORTFOLIO_DB';

export const DEFAULT_DB: Database = {
  profile: INITIAL_PROFILE,
  links: [
    {
      id: 'fb-1',
      title: 'FACEBOOK OFFICIAL',
      url: 'https://www.facebook.com/le.huu.luan.365739',
      clickCount: 0,
      order: 0,
      imageUrl: ''
    },
    {
      id: 'tt-1',
      title: 'TIKTOK CREATOR',
      url: 'https://www.tiktok.com/@thiendao999',
      clickCount: 0,
      order: 1,
      imageUrl: ''
    }
  ]
};

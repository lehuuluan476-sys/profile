
export interface UserProfile {
  name: string;
  username: string;
  bio: string;
  avatarUrl: string;
  school: string;
  major: string;
  hobbies: string[];
}

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  imageUrl?: string;
  clickCount: number;
  order: number;
}

export enum AppRoute {
  PUBLIC = 'public',
  ADMIN = 'admin',
  LOGIN = 'login'
}

export interface Database {
  profile: UserProfile;
  links: LinkItem[];
}

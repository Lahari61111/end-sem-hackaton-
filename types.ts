export interface User {
  username: string;
  email: string;
}

export interface Artwork {
  id: number;
  title: string;
  artist: string;
  year: string;
  description: string;
  imageUrl: string;
  category: 'Ancient' | 'Modern' | 'Renaissance' | 'Futuristic';
}

export interface Artist {
  id: number;
  name: string;
  bio: string;
  imageUrl: string;
  specialty: string;
}

export enum AuthView {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
}

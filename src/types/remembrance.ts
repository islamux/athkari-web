export interface Remembrance {
  id: number;
  category: string;
  text: string;
  text_without_diacritical: string;
  description: string;
  count: number;
  reference: string;
}

export interface RemembranceCategory {
  title: string;
  route: string;
  icon?: string;
}

export interface AppState {
  currentPage: string;
  fontSize: number;
  fontFamily: string;
  theme: 'light' | 'dark';
}
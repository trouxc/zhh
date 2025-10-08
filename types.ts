export type BilingualString = {
  en: string;
  ar: string;
};

export interface Slide {
  title: BilingualString;
  content: BilingualString[];
}

export interface Seminar {
  mainTitle: BilingualString;
  slides: Slide[];
}
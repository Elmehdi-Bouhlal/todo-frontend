export interface ReviewSlide {
  id: string;
  src: string;
  alt: string;
  step: string;
  title: string;
  description: string;
  rotation: number;
  scale: number;
  annotations: {
    navigation: string;
    primary: string;
    details: string;
  };
}

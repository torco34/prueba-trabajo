import { StaticImageData } from "next/image";

export interface StatItem {
  value?: string;
  label: string;
  highlight: string;
  image?: StaticImageData | React.ComponentType; // cambiar JSX.Element por ComponentType
}
export interface AboutSectionProps {
  image?: StaticImageData;
  title?: string;
  highlight?: string;
  description1?: string;
  description2?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
}

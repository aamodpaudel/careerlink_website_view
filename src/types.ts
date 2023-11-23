export interface NavItemsType {
  title: string;
  path: string;
  type: "text" | "button";
}

export interface ImageType {
  src: string;
  alt: string;
}

export interface iconCardData {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface FooterItemsType {
  title: string;
  path: string;
}

export interface IconProps {
  width?: number;
  height?: number;
  color?: string;
}

export interface BandProps {
  color?: string;
}

export type ContactDataType = {
  name: string;
  email: string;
  message: string;
};
export type NewsletterDataType = {
  email: string;
};

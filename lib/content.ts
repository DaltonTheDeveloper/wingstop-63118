import raw from "../content.json";

export type Service = { name: string; description: string };
export type Content = {
  name: string;
  tagline: string;
  about: string;
  services: Service[];
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  rating: number | null;
  review_count: number | null;
  colors: { primary: string; accent: string };
  recommended_domain: string | null;
  template?: string;
};

export function getContent(): Content {
  return raw as unknown as Content;
}

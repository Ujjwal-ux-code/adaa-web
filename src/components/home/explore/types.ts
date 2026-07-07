export type StyleCategory =
  | "Old Money"
  | "Streetwear"
  | "Minimal"
  | "Luxury"
  | "Korean"
  | "Ethnic"
  | "Boho"
  | "Retro";

export type CardSize = "small" | "medium" | "large";

export interface ExploreLook {
  id: number;

  slug: string;

  title: string;

  image: string;

  style: StyleCategory;

  size: CardSize;

  gender: "men" | "women";

  products: number;

  featured?: boolean;
}
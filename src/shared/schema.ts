export interface Product {
  slug?: string | any;
  brand?: string | any;
  url?: string | any;
  sku?: string | any;
  name?: string | any;
  description?: string | any;
  price?: string | any; // could be number if you want numeric price
  currency?: string | any;
  images?: string[] | any; // array of image URLs
  scraped_at?: string | any; // ISO datetime string
  terms?: string | any; // e.g., category keyword
  section?: string | any; // e.g., MAN, WOMAN, KIDS
  error?: string | any; // empty if no error
  image_downloads?: string[] | any; // array of image ID strings
  sizes?: string[] | any;
  originalPrice?: string[] | any;
  isBestseller?: string | any;
  isNew?: string | any;
  rating?: string | any;
  reviewCount?: string | any;
  inStock?: string | any;
  fabric?: string | any;
  occasion?: string | any;
  color?: string | any;
  washCare? :string | any;
  fit? :string | any;
}

export interface Category {
  id?: string | any;   // used as value in SelectItem
  name?: string | any; // displayed to the user
}

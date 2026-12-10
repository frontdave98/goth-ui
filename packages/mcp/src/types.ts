export interface CatalogComponent {
  name: string;
  title: string;
  category: string;
  priority: string;
  description: string;
  classes: string[];
  accessibility: string;
  snippet: string;
}

export interface CatalogTheme {
  id: string;
  name: string;
  segment: string;
  description: string;
  decorative: string[];
  tokens: Record<string, string>;
}

export interface Catalog {
  name: string;
  version: string;
  fontsHref: string;
  fontFamilies: string[];
  categories: string[];
  themes: CatalogTheme[];
  components: CatalogComponent[];
}

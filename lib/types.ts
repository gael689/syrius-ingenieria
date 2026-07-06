export type NavItem = {
  label: string;
  href: string;
  /** Subítems de menú (dropdown / mega-menú / acordeón mobile). */
  children?: NavItem[];
};

export type Producto = {
  slug: string;
  nombre: string;
  marca:
    | "Fisher"
    | "Rosemount"
    | "Crosby"
    | "Anderson Greenwood"
    | "Micro Motion"
    | "Bettis"
    | "FIELDVUE"
    | "Emerson";
  /** Clave de categoría/subcategoría (coincide con la ruta). */
  categoria: string;
  descripcion: string;
  /** /images/productos/<slug>.webp */
  image: string;
  /** Link para el CTA "Ver en Emerson". */
  emersonUrl: string;
};

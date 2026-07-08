export type NavItem = {
  label: string;
  href: string;
  /** Subítems de menú (dropdown / mega-menú / acordeón mobile). */
  children?: NavItem[];
};

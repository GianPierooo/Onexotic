/**
 * Exportación centralizada de componentes de layout
 */

export { default as Header } from './Header';
export { default as Footer } from './Footer';
export { default as Layout } from './Layout';
export { default as Navbar } from './Navbar';

// Exportar tipos también (Footer no tiene props exportados)
export type { HeaderProps } from './Header';
export type { LayoutProps } from './Layout';
export type { NavbarProps } from './Navbar';


/**
 * Exportación centralizada de componentes de shop
 */

export { default as ProductCard } from './ProductCard';
export { default as ProductGrid } from './ProductGrid';
export { default as FilterTallas } from './FilterTallas';
export { default as FilterColores } from './FilterColores';
export { default as StockBadge } from './StockBadge';

// Exportar tipos también
export type { Product, ProductCardProps } from './ProductCard';
export type { ProductGridProps } from './ProductGrid';
export type { Talla, FilterTallasProps } from './FilterTallas';
export type { Color, FilterColoresProps } from './FilterColores';
export type { StockBadgeProps } from './StockBadge';


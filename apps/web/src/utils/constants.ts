/**
 * Constants - OnExotic
 * 
 * Constantes utilizadas en toda la aplicación
 */

/**
 * Estados de pedido
 */
export const ORDER_STATUS = {
  PENDIENTE: 'pendiente',
  CONFIRMADO: 'confirmado',
  EN_PREPARACION: 'en_preparacion',
  ENVIADO: 'enviado',
  ENTREGADO: 'entregado',
  CANCELADO: 'cancelado',
} as const;

/**
 * Etiquetas de estados de pedido para mostrar en UI
 */
export const ORDER_STATUS_LABELS: Record<string, string> = {
  [ORDER_STATUS.PENDIENTE]: 'Pendiente',
  [ORDER_STATUS.CONFIRMADO]: 'Confirmado',
  [ORDER_STATUS.EN_PREPARACION]: 'En Preparación',
  [ORDER_STATUS.ENVIADO]: 'Enviado',
  [ORDER_STATUS.ENTREGADO]: 'Entregado',
  [ORDER_STATUS.CANCELADO]: 'Cancelado',
};

/**
 * Métodos de pago
 */
export const PAYMENT_METHODS = {
  TARJETA: 'tarjeta',
  PAYPAL: 'paypal',
  TRANSFERENCIA: 'transferencia',
} as const;

/**
 * Tallas disponibles
 */
export const TALLAS = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'] as const;

/**
 * Categorías de productos
 */
export const CATEGORIAS = [
  'Hoodies',
  'T-Shirts',
  'Jeans',
  'Sneakers',
  'Jackets',
  'Pants',
  'Accessories',
  'Sweaters',
] as const;


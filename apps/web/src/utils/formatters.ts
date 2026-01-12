/**
 * Formatters - OnExotic
 * 
 * Utilidades para formatear datos (precios, fechas, etc.)
 */

/**
 * Formatea un precio en formato de moneda PEN (Soles)
 * @param price - Precio en número
 * @returns Precio formateado (ej: "S/ 89.99")
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
};

/**
 * Formatea una fecha en formato español
 * @param date - Fecha (Date o string)
 * @returns Fecha formateada (ej: "18 de noviembre de 2025")
 */
export const formatDate = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(dateObj);
};

/**
 * Formatea una fecha corta
 * @param date - Fecha (Date o string)
 * @returns Fecha formateada (ej: "18/11/2025")
 */
export const formatDateShort = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(dateObj);
};


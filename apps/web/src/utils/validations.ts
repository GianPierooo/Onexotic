/**
 * Validations - OnExotic
 * 
 * Utilidades para validar datos de formularios
 */

/**
 * Valida un email
 * @param email - Email a validar
 * @returns true si es válido, false si no
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida una contraseña (mínimo 8 caracteres)
 * @param password - Contraseña a validar
 * @returns true si es válida, false si no
 */
export const isValidPassword = (password: string): boolean => {
  return password.length >= 8;
};

/**
 * Valida que dos contraseñas coincidan
 * @param password - Contraseña
 * @param confirmPassword - Confirmación de contraseña
 * @returns true si coinciden, false si no
 */
export const passwordsMatch = (password: string, confirmPassword: string): boolean => {
  return password === confirmPassword;
};

/**
 * Valida un número de teléfono (formato español básico)
 * @param phone - Teléfono a validar
 * @returns true si es válido, false si no
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^(\+34|0034)?[6-9]\d{8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};


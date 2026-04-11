/**
 * Security utilities for the RAIT Tracker platform.
 * Implements centralized sanitization and XSS protection for user inputs.
 */

/**
 * Sanitizes a string to prevent XSS attacks by removing common script tags and patterns.
 * React already escapes rendering, but this provides a second layer of defense
 * for data being stored in localStorage or sent to an API.
 */
export function sanitizeInput(value: string): string {
  if (!value) return '';
  
  return value
    .replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gim, '') // Remove <script> tags
    .replace(/on\w+="[^"]*"/gim, '') // Remove inline event handlers like onclick
    .replace(/javascript:[^"]*/gim, '') // Remove javascript: URIs
    .trim();
}

/**
 * Validates if an input contains potentially malicious characters.
 * Returns an error message if invalid, or null if safe.
 */
export function validateSafeInput(value: string, fieldName: string): string | null {
  const sanitized = sanitizeInput(value);
  
  if (value !== sanitized || /[<>{}[\]\\]/.test(value)) {
    return `${fieldName} contains restricted characters or patterns for security reasons.`;
  }
  
  return null;
}

/**
 * Specifically validates emails to ensure they follow a strict pattern.
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

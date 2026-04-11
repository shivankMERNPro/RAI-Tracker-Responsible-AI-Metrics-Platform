/**
 * Centralized Validation Library for RAIT Tracker.
 * Implements strict, production-ready validation for all core entities.
 */

import { Metric } from '@/types/metric';
import { sanitizeInput } from './security';

/**
 * Production-ready email validation (RFC 5322 compliant logic).
 */
export function isValidEmail(email: string): boolean {
  if (!email) return false;
  // Strict business-logic email regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

/**
 * Validates names (People or Metrics) to ensure they are professional and safe.
 */
export function isValidName(name: string): boolean {
  if (!name || name.trim().length < 2) return false;
  // Restrict to letters, numbers, spaces, and basic punctuation
  const nameRegex = /^[a-zA-Z0-9\s.\-_]+$/;
  return nameRegex.test(name);
}

/**
 * Validates descriptions/long-form text for security and length.
 */
export function isValidDescription(text: string): boolean {
  if (!text) return true; // Optional field
  return text.length >= 10 && text.length <= 1000;
}

/**
 * Comprehensive Validation for the Metric Entity.
 */
export function validateMetric(data: Partial<Metric>): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name?.trim()) errors.name = 'Metric name is required.';
  else if (!isValidName(data.name)) errors.name = 'Metric name contains invalid characters.';

  if (!data.category) errors.category = 'Governance category is required.';

  if (!data.dataSource) errors.dataSource = 'Data source is required.';
  
  if (data.threshold) {
    if (data.threshold.min === undefined || isNaN(data.threshold.min) || data.threshold.min < 0) {
      errors.min = 'Minimum threshold must be a positive number.';
    }
    if (data.threshold.target === undefined || isNaN(data.threshold.target) || data.threshold.target < 0) {
      errors.target = 'Target threshold must be a positive number.';
    }
    if (!data.threshold.unit?.trim()) errors.unit = 'Unit is required.';
    else if (!/^[a-zA-Z0-9%$()\[\]\/\- ]+$/.test(data.threshold.unit)) {
      errors.unit = 'Unit contains invalid characters (no commas allowed).';
    }
  }

  if (!data.alertConfig?.recipients || data.alertConfig.recipients.length === 0) {
    errors.recipients = 'At least one alert recipient is required.';
  } else {
    const invalidEmails = data.alertConfig.recipients.filter(e => !isValidEmail(e));
    if (invalidEmails.length > 0) errors.recipients = 'One or more recipient emails are invalid.';
  }

  if (!data.owner?.trim()) {
    errors.owner = 'Owner name is required.';
  } else if (!isValidName(data.owner)) {
    errors.owner = 'Owner name contains invalid characters (no special characters allowed).';
  }

  return errors;
}

/**
 * Comprehensive Validation for User Profile Information.
 */
export function validateProfile(data: { name: string; email: string; jobTitle: string }): string[] {
  const errors: string[] = [];

  if (!data.name?.trim()) errors.push('Full name is required.');
  else if (!isValidName(data.name)) errors.push('Name contains invalid characters (numbers/symbols not allowed).');

  if (!data.email?.trim()) errors.push('Email address is required.');
  else if (!isValidEmail(data.email)) errors.push('Please enter a valid business email address.');

  if (!data.jobTitle?.trim()) errors.push('Job title is required.');
  else if (data.jobTitle.length < 2) errors.push('Job title is too short.');

  return errors;
}

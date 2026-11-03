/**
 * Frontend Security & Sanitization Utilities
 * Protects against XSS, malicious URL injection, and protocol manipulation.
 */

// Safe protocol schemes permitted in clickable links
const SAFE_URL_PATTERN = /^(https?:\/\/|mailto:|tel:|\/|#)/i;

// Dangerous protocols and scripts
const DANGEROUS_PROTOCOLS = /^(javascript:|data:|vbscript:|file:)/i;

/**
 * Validates and sanitizes a URL before placing it into an href attribute.
 * Prevents javascript: URI-based XSS attacks.
 * 
 * @param {string} url - Target URL to validate
 * @param {string} fallback - Fallback URL if target is unsafe (defaults to '#')
 * @returns {string} Sanitized, safe URL
 */
export function sanitizeUrl(url, fallback = '#') {
  if (!url || typeof url !== 'string') {
    return fallback;
  }

  const trimmed = url.trim();

  // Block dangerous schemes
  if (DANGEROUS_PROTOCOLS.test(trimmed)) {
    console.warn(`[Security Alert] Blocked potentially malicious URL scheme: ${trimmed}`);
    return fallback;
  }

  // Validate allowed schemes
  if (SAFE_URL_PATTERN.test(trimmed)) {
    return trimmed;
  }

  // If scheme is missing (e.g. "www.linkedin.com/in/..."), prefix with https://
  if (trimmed.startsWith('www.') || trimmed.includes('.')) {
    return `https://${trimmed}`;
  }

  return fallback;
}

/**
 * Sanitizes plain text input by stripping null bytes and dangerous HTML tags.
 * 
 * @param {string} text - Raw input string
 * @returns {string} Sanitized string
 */
export function sanitizeText(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/\x00/g, '') // remove null bytes
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // strip script tags
    .trim();
}


import { NextRequest, NextResponse } from 'next/server';

// Types
interface RateLimitEntry {
  count: number;
  resetTime: number;
  blocked: boolean;
}

interface SecurityConfig {
  rateLimit: {
    windowMs: number;
    maxRequests: number;
    blockDuration: number;
  };
  cors: {
    allowedOrigins: string[];
    allowedMethods: string[];
    allowedHeaders: string[];
    credentials: boolean;
  };
  geoRestrictions: {
    blockedCountries: string[];
    allowedCountries: string[];
  };
  blockedUserAgents: string[];
  suspiciousPatterns: RegExp[];
}

interface SecurityHeaders {
  'Content-Security-Policy': string;
  'X-Frame-Options': string;
  'X-Content-Type-Options': string;
  'Referrer-Policy': string;
  'Strict-Transport-Security': string;
  'X-XSS-Protection': string;
  'Permissions-Policy': string;
  'X-DNS-Prefetch-Control': string;
  'X-Download-Options': string;
  'Cross-Origin-Opener-Policy': string;
  'Cross-Origin-Embedder-Policy': string;
  'Cross-Origin-Resource-Policy': string;
}

interface LogEntry {
  timestamp: string;
  ip: string;
  userAgent: string;
  method: string;
  url: string;
  country?: string;
  threat: 'none' | 'rate_limit' | 'blocked_agent' | 'suspicious_pattern' | 'geo_blocked';
  blocked: boolean;
}

// In-memory stores (use Redis in production)
const rateLimitStore = new Map<string, RateLimitEntry>();
const blockedIPs = new Set<string>();
const securityLogs: LogEntry[] = [];

// Security configuration
const securityConfig: SecurityConfig = {
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100,
    blockDuration: 60 * 60 * 1000, // 1 hour
  },
  cors: {
    allowedOrigins: [
      'http://localhost:3000',
      'https://yourdomain.com',
      process.env.NEXT_PUBLIC_APP_URL || '',
    ].filter(Boolean),
    allowedMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: [
      'Accept',
      'Accept-Language',
      'Content-Language',
      'Content-Type',
      'Authorization',
      'X-Requested-With',
    ],
    credentials: true,
  },
  geoRestrictions: {
    blockedCountries: [], // Add country codes like ['CN', 'RU'] if needed
    allowedCountries: [], // Leave empty to allow all, or specify allowed countries
  },
  blockedUserAgents: [
    'curl',
    'wget',
    'python-requests',
    'PostmanRuntime',
    'Insomnia',
    'Thunder Client',
    'Nikto',
    'sqlmap',
    'nmap',
    'masscan',
    'ZmEu',
    'w3af',
    'Havij',
    'libwww-perl',
    'Python-urllib',
    'python-httpx',
  ],
  suspiciousPatterns: [
    /union.*select/i,
    /script.*alert/i,
    /'.*or.*'=/i,
    /drop.*table/i,
    /exec.*xp_/i,
    /<script/i,
    /javascript:/i,
    /vbscript:/i,
    /onload=/i,
    /onerror=/i,
    /\.\.\/\.\.\//,
    /\/etc\/passwd/,
    /\/proc\/self\/environ/,
    /php:\/\/input/,
    /data:\/\/text/,
  ],
};

// Security headers configuration
const getSecurityHeaders = (): SecurityHeaders => ({
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://vercel.live",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "media-src 'self' https:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join('; '),
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-XSS-Protection': '1; mode=block',
  'Permissions-Policy': [
    'camera=()',
    'microphone=()',
    'geolocation=(self)',
    'interest-cohort=()',
    'payment=(self)',
    'usb=()',
    'accelerometer=()',
    'gyroscope=()',
    'magnetometer=()',
  ].join(', '),
  'X-DNS-Prefetch-Control': 'off',
  'X-Download-Options': 'noopen',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
  'Cross-Origin-Resource-Policy': 'same-origin',
});

// Utility functions
const getClientIP = (request: NextRequest): string => {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  const cfConnectingIP = request.headers.get('cf-connecting-ip');
  
  if (cfConnectingIP) return cfConnectingIP;
  if (realIP) return realIP;
  if (forwarded) return forwarded.split(',')[0].trim();
  
  return 'unknown';
};

const getCountryFromIP = async (ip: string): Promise<string | null> => {
  try {
    if (ip === 'unknown' || ip.startsWith('127.') || ip.startsWith('192.168.') || ip.startsWith('10.')) {
      return null;
    }
    
    // Use a free IP geolocation service (replace with your preferred service)
    const response = await fetch(`http://ip-api.com/json/${ip}?fields=countryCode`);
    const data = await response.json();
    return data.countryCode || null;
  } catch {
    return null;
  }
};

const sanitizeString = (str: string): string => {
  return str
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/vbscript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim();
};

const isRateLimited = (ip: string): boolean => {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  
  if (!entry) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + securityConfig.rateLimit.windowMs, blocked: false });
    return false;
  }
  
  // Check if still blocked
  if (entry.blocked && now < entry.resetTime) {
    return true;
  }
  
  // Reset if window expired
  if (now > entry.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + securityConfig.rateLimit.windowMs, blocked: false });
    return false;
  }
  
  // Increment count
  entry.count++;
  
  // Block if limit exceeded
  if (entry.count > securityConfig.rateLimit.maxRequests) {
    entry.blocked = true;
    entry.resetTime = now + securityConfig.rateLimit.blockDuration;
    blockedIPs.add(ip);
    return true;
  }
  
  return false;
};

const isBlockedUserAgent = (userAgent: string): boolean => {
  const ua = userAgent.toLowerCase();
  return securityConfig.blockedUserAgents.some(blocked => 
    ua.includes(blocked.toLowerCase())
  );
};

const hasSuspiciousPattern = (url: string, userAgent: string): boolean => {
  const combined = `${url} ${userAgent}`.toLowerCase();
  return securityConfig.suspiciousPatterns.some(pattern => pattern.test(combined));
};

const isGeoBlocked = async (ip: string): Promise<boolean> => {
  if (securityConfig.geoRestrictions.blockedCountries.length === 0 && 
      securityConfig.geoRestrictions.allowedCountries.length === 0) {
    return false;
  }
  
  const country = await getCountryFromIP(ip);
  if (!country) return false;
  
  // Check blocked countries
  if (securityConfig.geoRestrictions.blockedCountries.includes(country)) {
    return true;
  }
  
  // Check allowed countries (if specified)
  if (securityConfig.geoRestrictions.allowedCountries.length > 0) {
    return !securityConfig.geoRestrictions.allowedCountries.includes(country);
  }
  
  return false;
};

const logSecurityEvent = (
  ip: string,
  userAgent: string,
  method: string,
  url: string,
  threat: LogEntry['threat'],
  blocked: boolean,
  country?: string
): void => {
  const logEntry: LogEntry = {
    timestamp: new Date().toISOString(),
    ip,
    userAgent,
    method,
    url,
    country,
    threat,
    blocked,
  };
  
  securityLogs.push(logEntry);
  
  // Keep only last 1000 entries
  if (securityLogs.length > 1000) {
    securityLogs.shift();
  }
  
  // Log to console for development (use proper logging service in production)
  if (blocked) {
    console.warn('🚨 Security threat blocked:', logEntry);
  }
};

const handleCORS = (request: NextRequest, response: NextResponse): NextResponse => {
  const origin = request.headers.get('origin');
  const method = request.method;
  
  if (method === 'OPTIONS') {
    // Handle preflight request
    if (origin && securityConfig.cors.allowedOrigins.includes(origin)) {
      response.headers.set('Access-Control-Allow-Origin', origin);
    }
    response.headers.set('Access-Control-Allow-Methods', securityConfig.cors.allowedMethods.join(', '));
    response.headers.set('Access-Control-Allow-Headers', securityConfig.cors.allowedHeaders.join(', '));
    response.headers.set('Access-Control-Max-Age', '86400');
    
    if (securityConfig.cors.credentials) {
      response.headers.set('Access-Control-Allow-Credentials', 'true');
    }
    
    return response;
  }
  
  // Handle actual request
  if (origin && securityConfig.cors.allowedOrigins.includes(origin)) {
    response.headers.set('Access-Control-Allow-Origin', origin);
    
    if (securityConfig.cors.credentials) {
      response.headers.set('Access-Control-Allow-Credentials', 'true');
    }
  }
  
  return response;
};

const applySecurityHeaders = (response: NextResponse): NextResponse => {
  const headers = getSecurityHeaders();
  
  Object.entries(headers).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  
  return response;
};

// Main middleware function
export async function middleware(request: NextRequest): Promise<NextResponse> {
  const startTime = Date.now();
  const ip = getClientIP(request);
  const userAgent = request.headers.get('user-agent') || '';
  const url = request.url;
  const method = request.method;
  
  let response = NextResponse.next();
  let blocked = false;
  let threat: LogEntry['threat'] = 'none';
  let country: string | undefined;
  
  try {
    // Check if IP is already blocked
    if (blockedIPs.has(ip)) {
      blocked = true;
      threat = 'rate_limit';
      response = new NextResponse('Too Many Requests', { status: 429 });
      logSecurityEvent(ip, userAgent, method, url, threat, blocked, country);
      return applySecurityHeaders(response);
    }
    
    // Rate limiting check
    if (isRateLimited(ip)) {
      blocked = true;
      threat = 'rate_limit';
      response = new NextResponse('Too Many Requests', { status: 429 });
      logSecurityEvent(ip, userAgent, method, url, threat, blocked, country);
      return applySecurityHeaders(response);
    }
    
    // User agent blocking
    if (isBlockedUserAgent(userAgent)) {
      blocked = true;
      threat = 'blocked_agent';
      response = new NextResponse('Forbidden', { status: 403 });
      logSecurityEvent(ip, userAgent, method, url, threat, blocked, country);
      return applySecurityHeaders(response);
    }
    
    // Suspicious pattern detection
    if (hasSuspiciousPattern(url, userAgent)) {
      blocked = true;
      threat = 'suspicious_pattern';
      response = new NextResponse('Forbidden', { status: 403 });
      logSecurityEvent(ip, userAgent, method, url, threat, blocked, country);
      return applySecurityHeaders(response);
    }
    
    // Geolocation blocking (async)
    if (await isGeoBlocked(ip)) {
      blocked = true;
      threat = 'geo_blocked';
      country = await getCountryFromIP(ip) || undefined;
      response = new NextResponse('Access Denied', { status: 403 });
      logSecurityEvent(ip, userAgent, method, url, threat, blocked, country);
      return applySecurityHeaders(response);
    }
    
    // Handle CORS
    response = handleCORS(request, response);
    
    // Apply security headers
    response = applySecurityHeaders(response);
    
    // Add security monitoring headers
    response.headers.set('X-Request-ID', crypto.randomUUID());
    response.headers.set('X-Response-Time', `${Date.now() - startTime}ms`);
    
    // Log successful request
    country = await getCountryFromIP(ip) || undefined;
    logSecurityEvent(ip, userAgent, method, url, threat, blocked, country);
    
    return response;
    
  } catch (error) {
    console.error('Security middleware error:', error);
    
    // Log error but don't block request
    logSecurityEvent(ip, userAgent, method, url, 'none', false, country);
    
    return applySecurityHeaders(response);
  }
}

// Configuration for which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/health (health check endpoint)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!api/health|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};

// Export utility functions for use in API routes
export const securityUtils = {
  getRateLimitStatus: (ip: string) => rateLimitStore.get(ip),
  getSecurityLogs: () => securityLogs.slice(-100), // Return last 100 logs
  clearBlockedIP: (ip: string) => {
    blockedIPs.delete(ip);
    rateLimitStore.delete(ip);
  },
  addBlockedIP: (ip: string) => {
    blockedIPs.add(ip);
    rateLimitStore.set(ip, {
      count: 999,
      resetTime: Date.now() + securityConfig.rateLimit.blockDuration,
      blocked: true,
    });
  },
  isIPBlocked: (ip: string) => blockedIPs.has(ip),
  sanitizeInput: sanitizeString,
};
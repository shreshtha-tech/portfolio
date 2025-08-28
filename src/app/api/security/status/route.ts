import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';

// Types for security monitoring data
interface SecurityMetrics {
  totalRequests: number;
  blockedRequests: number;
  successfulRequests: number;
  failedAuthAttempts: number;
  averageResponseTime: number;
  uptimePercentage: number;
}

interface RateLimitStatus {
  enabled: boolean;
  windowSize: string;
  maxRequests: number;
  currentRequests: number;
  resetTime: string;
  blockedIPs: number;
}

interface SecurityEvent {
  id: string;
  type: 'auth_failure' | 'rate_limit' | 'suspicious_activity' | 'blocked_ip' | 'security_scan';
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  sourceIP: string;
  userAgent?: string;
  resolved: boolean;
}

interface SystemHealth {
  status: 'healthy' | 'degraded' | 'down';
  cpu: number;
  memory: number;
  disk: number;
  database: 'connected' | 'disconnected';
  cache: 'operational' | 'degraded' | 'down';
  lastHealthCheck: string;
}

interface SecurityHeaders {
  contentSecurityPolicy: boolean;
  strictTransportSecurity: boolean;
  xFrameOptions: boolean;
  xContentTypeOptions: boolean;
  referrerPolicy: boolean;
  permissionsPolicy: boolean;
  crossOriginEmbedderPolicy: boolean;
}

interface PerformanceMetrics {
  averageResponseTime: number;
  p95ResponseTime: number;
  throughput: number;
  errorRate: number;
  activeConnections: number;
  queuedRequests: number;
}

interface SecurityStatusResponse {
  success: boolean;
  timestamp: string;
  data: {
    metrics: SecurityMetrics;
    rateLimiting: RateLimitStatus;
    recentEvents: SecurityEvent[];
    systemHealth: SystemHealth;
    securityHeaders: SecurityHeaders;
    blockedIPs: {
      count: number;
      topBlocked: Array<{
        ip: string;
        attempts: number;
        lastAttempt: string;
        reason: string;
      }>;
    };
    performance: PerformanceMetrics;
  };
}

// Mock data for demonstration - in production, this would come from actual monitoring systems
const generateMockData = (): SecurityStatusResponse['data'] => {
  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
  
  return {
    metrics: {
      totalRequests: 45672,
      blockedRequests: 234,
      successfulRequests: 44891,
      failedAuthAttempts: 67,
      averageResponseTime: 145,
      uptimePercentage: 99.97
    },
    rateLimiting: {
      enabled: true,
      windowSize: '15 minutes',
      maxRequests: 1000,
      currentRequests: 247,
      resetTime: new Date(now.getTime() + 15 * 60 * 1000).toISOString(),
      blockedIPs: 12
    },
    recentEvents: [
      {
        id: 'evt_001',
        type: 'suspicious_activity',
        timestamp: new Date(now.getTime() - 5 * 60 * 1000).toISOString(),
        severity: 'high',
        description: 'Multiple failed login attempts detected',
        sourceIP: '192.168.1.***',
        userAgent: 'Mozilla/5.0 (automated)',
        resolved: false
      },
      {
        id: 'evt_002',
        type: 'rate_limit',
        timestamp: new Date(now.getTime() - 15 * 60 * 1000).toISOString(),
        severity: 'medium',
        description: 'Rate limit exceeded for IP address',
        sourceIP: '10.0.0.***',
        resolved: true
      },
      {
        id: 'evt_003',
        type: 'blocked_ip',
        timestamp: new Date(now.getTime() - 30 * 60 * 1000).toISOString(),
        severity: 'medium',
        description: 'IP address added to blocklist',
        sourceIP: '172.16.0.***',
        resolved: true
      },
      {
        id: 'evt_004',
        type: 'security_scan',
        timestamp: new Date(now.getTime() - 45 * 60 * 1000).toISOString(),
        severity: 'low',
        description: 'Automated security scan detected',
        sourceIP: '203.12.34.***',
        userAgent: 'Security Scanner v2.1',
        resolved: true
      }
    ],
    systemHealth: {
      status: 'healthy',
      cpu: 23.5,
      memory: 67.2,
      disk: 45.8,
      database: 'connected',
      cache: 'operational',
      lastHealthCheck: now.toISOString()
    },
    securityHeaders: {
      contentSecurityPolicy: true,
      strictTransportSecurity: true,
      xFrameOptions: true,
      xContentTypeOptions: true,
      referrerPolicy: true,
      permissionsPolicy: true,
      crossOriginEmbedderPolicy: false
    },
    blockedIPs: {
      count: 47,
      topBlocked: [
        {
          ip: '192.168.1.***',
          attempts: 156,
          lastAttempt: new Date(now.getTime() - 10 * 60 * 1000).toISOString(),
          reason: 'Brute force attack'
        },
        {
          ip: '10.0.0.***',
          attempts: 89,
          lastAttempt: new Date(now.getTime() - 25 * 60 * 1000).toISOString(),
          reason: 'Rate limit violations'
        },
        {
          ip: '172.16.0.***',
          attempts: 67,
          lastAttempt: new Date(now.getTime() - 40 * 60 * 1000).toISOString(),
          reason: 'Suspicious activity'
        }
      ]
    },
    performance: {
      averageResponseTime: 145,
      p95ResponseTime: 328,
      throughput: 1247,
      errorRate: 0.52,
      activeConnections: 234,
      queuedRequests: 12
    }
  };
};

// Authentication middleware
async function authenticateRequest(request: NextRequest): Promise<boolean> {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return false;
    }

    const token = authHeader.substring(7);
    
    // In production, verify JWT token against your auth system
    // For now, we'll check for a simple token format
    if (!token || token.length < 10) {
      return false;
    }

    // Mock token validation - replace with actual JWT verification
    const validTokens = [
      'admin_token_12345',
      'security_monitor_token',
      'dashboard_access_token'
    ];

    return validTokens.includes(token);
  } catch (error) {
    console.error('Authentication error:', error);
    return false;
  }
}

// Authorization check - ensure user has security monitoring permissions
async function authorizeSecurityAccess(request: NextRequest): Promise<boolean> {
  try {
    // In production, check user roles and permissions
    const userRole = request.headers.get('x-user-role');
    const allowedRoles = ['admin', 'security_officer', 'system_monitor'];
    
    return userRole ? allowedRoles.includes(userRole) : false;
  } catch (error) {
    console.error('Authorization error:', error);
    return false;
  }
}

// Rate limiting check
function checkRateLimit(request: NextRequest): boolean {
  const clientIP = request.headers.get('x-forwarded-for') || 
                   request.headers.get('x-real-ip') || 
                   'unknown';
  
  // In production, implement proper rate limiting with Redis or similar
  // For now, we'll allow all requests
  return true;
}

// Main API handler
export async function GET(request: NextRequest) {
  try {
    // Security checks
    const isAuthenticated = await authenticateRequest(request);
    if (!isAuthenticated) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Authentication required',
          code: 'AUTH_REQUIRED'
        },
        { status: 401 }
      );
    }

    const isAuthorized = await authorizeSecurityAccess(request);
    if (!isAuthorized) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Insufficient permissions',
          code: 'INSUFFICIENT_PERMISSIONS'
        },
        { status: 403 }
      );
    }

    const rateLimitOk = checkRateLimit(request);
    if (!rateLimitOk) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Rate limit exceeded',
          code: 'RATE_LIMIT_EXCEEDED'
        },
        { status: 429 }
      );
    }

    // Generate security monitoring data
    const securityData = generateMockData();

    const response: SecurityStatusResponse = {
      success: true,
      timestamp: new Date().toISOString(),
      data: securityData
    };

    // Set security headers
    const headers = new Headers();
    headers.set('Content-Type', 'application/json');
    headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    headers.set('Pragma', 'no-cache');
    headers.set('Expires', '0');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('X-Frame-Options', 'DENY');
    headers.set('X-XSS-Protection', '1; mode=block');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

    return NextResponse.json(response, {
      status: 200,
      headers
    });

  } catch (error) {
    console.error('Security monitoring API error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        code: 'INTERNAL_ERROR',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}

// POST handler for updating security settings or acknowledging events
export async function POST(request: NextRequest) {
  try {
    const isAuthenticated = await authenticateRequest(request);
    if (!isAuthenticated) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const isAuthorized = await authorizeSecurityAccess(request);
    if (!isAuthorized) {
      return NextResponse.json(
        { success: false, error: 'Insufficient permissions' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { action, eventId, settings } = body;

    switch (action) {
      case 'acknowledge_event':
        if (!eventId) {
          return NextResponse.json(
            { success: false, error: 'Event ID required' },
            { status: 400 }
          );
        }
        // In production, update event status in database
        return NextResponse.json({
          success: true,
          message: `Event ${eventId} acknowledged`,
          timestamp: new Date().toISOString()
        });

      case 'update_settings':
        if (!settings) {
          return NextResponse.json(
            { success: false, error: 'Settings object required' },
            { status: 400 }
          );
        }
        // In production, update security settings
        return NextResponse.json({
          success: true,
          message: 'Security settings updated',
          timestamp: new Date().toISOString()
        });

      case 'block_ip':
        const { ip, reason } = body;
        if (!ip) {
          return NextResponse.json(
            { success: false, error: 'IP address required' },
            { status: 400 }
          );
        }
        // In production, add IP to blocklist
        return NextResponse.json({
          success: true,
          message: `IP ${ip} blocked`,
          timestamp: new Date().toISOString()
        });

      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }

  } catch (error) {
    console.error('Security monitoring POST error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}

// Method not allowed for other HTTP methods
export async function PUT() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function PATCH() {
  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  );
}
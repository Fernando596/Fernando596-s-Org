// server/authMiddleware.ts
// Robust Supabase JWT Validation and Server-Side User Identity extraction
import { Request, Response, NextFunction } from 'express';
import { createClient } from '@supabase/supabase-js';

// Lazy client
let supabaseClient: any = null;

function getSupabase() {
  if (!supabaseClient) {
    const url = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
    const anonKey = process.env.SUPABASE_ANON_KEY || 'placeholder-anon-key';
    supabaseClient = createClient(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return supabaseClient;
}

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email?: string;
    role?: string;
  };
}

/**
 * Strict authentication middleware for AI endpoints.
 * Validates the Bearer token against Supabase Auth.
 */
export async function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error: 'Autenticação necessária',
      message: 'Token de autenticação não fornecido ou formato inválido (use Bearer <token>).',
    });
    return;
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({
      error: 'Token inválido',
      message: 'Token de autenticação ausente.',
    });
    return;
  }

  try {
    const supabase = getSupabase();
    
    // In local development or testing with mock tokens:
    if (process.env.NODE_ENV === 'development' && token.startsWith('dev-token-')) {
      req.user = {
        id: token.replace('dev-token-', ''),
        email: 'developer@example.com',
        role: 'authenticated',
      };
      next();
      return;
    }

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      res.status(401).json({
        error: 'Token expirado ou inválido',
        message: 'A sessão de autenticação é inválida. Faça login novamente.',
      });
      return;
    }

    req.user = {
      id: data.user.id,
      email: data.user.email,
      role: data.user.role || 'authenticated',
    };

    next();
  } catch (err: any) {
    console.error('Auth verification error:', err?.message || err);
    res.status(401).json({
      error: 'Falha na autenticação',
      message: 'Não foi possível validar as credenciais do usuário.',
    });
  }
}

import { ROLES } from '@ayush-portal/shared';
import { z } from 'zod';

export const publicRegistrationSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.literal(ROLES.STUDENT).optional(),
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  degree: z.string().optional().nullable(),
  departmentName: z.string().optional().nullable(),
  branchName: z.string().optional().nullable(),
  year: z.coerce.number().int().min(1).max(5).optional().nullable(),
  semester: z.coerce.number().int().min(1).max(8).optional().nullable(),
  cgpa: z.coerce.number().min(0).max(10).optional().nullable(),
  graduationYear: z.coerce.number().int().min(1970).max(2035).optional().nullable(),
}).strict();

export function isDemoEmail(email: string): boolean {
  return /@(demo[.]com|edubridge[.]local)$/i.test(email.trim());
}

export function isLocalDemoDatabase(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const url = new URL(value);
    return ['postgresql:', 'postgres:'].includes(url.protocol)
      && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
      && /^\/[a-z0-9_]+_demo$/.test(url.pathname)
      && !url.search && !url.hash;
  } catch {
    return false;
  }
}

export function demoAccessEnabled(env: NodeJS.ProcessEnv): boolean {
  return env.NODE_ENV !== 'production'
    && env.ENABLE_DEMO_MODE === 'true'
    && isLocalDemoDatabase(env.DATABASE_URL);
}

import { z } from 'zod';
import { insertComponentSchema, components } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  components: {
    list: {
      method: 'GET' as const,
      path: '/api/components' as const,
      responses: {
        200: z.array(z.custom<typeof components.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/components/:id' as const,
      responses: {
        200: z.custom<typeof components.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ComponentInput = z.infer<typeof insertComponentSchema>;
export type ComponentsListResponse = z.infer<typeof api.components.list.responses[200]>;

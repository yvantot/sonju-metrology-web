/**
 * Lightweight Supabase (PostgreSQL PostgREST + Auth) HTTP Client
 *
 * Uses native browser/Node fetch with zero external CDN dependencies or build steps.
 * Speaks Supabase's official /rest/v1/* and /auth/v1/* endpoints directly.
 */

export class SupabaseRequestError extends Error {
  constructor(message, { status = 0, code = '', details = '' } = {}) {
    super(message);
    this.name = 'SupabaseRequestError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function createSupabaseClient({ url, anonKey, fetchImpl = globalThis.fetch } = {}) {
  const baseUrl = String(url || '').trim().replace(/\/+$/, '');
  const apiKey = String(anonKey || '').trim();
  let accessToken = '';

  function buildHeaders({ includeJson = false, prefer = '' } = {}) {
    const headers = {
      apikey: apiKey,
      Authorization: `Bearer ${accessToken || apiKey}`,
    };
    if (includeJson) {
      headers['Content-Type'] = 'application/json';
    }
    if (prefer) {
      headers.Prefer = prefer;
    }
    return headers;
  }

  async function request(path, { method = 'GET', body, prefer = '' } = {}) {
    if (typeof fetchImpl !== 'function') {
      throw new SupabaseRequestError('Fetch API is unavailable in this runtime.');
    }

    const response = await fetchImpl(`${baseUrl}${path}`, {
      method,
      headers: buildHeaders({ includeJson: body !== undefined, prefer }),
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const text = await response.text();
    let payload = null;
    if (text) {
      try {
        payload = JSON.parse(text);
      } catch {
        payload = { message: text };
      }
    }

    if (!response.ok) {
      const msg =
        payload?.message ||
        payload?.error_description ||
        payload?.error ||
        `Supabase request failed with HTTP ${response.status}`;
      throw new SupabaseRequestError(msg, {
        status: response.status,
        code: payload?.code || '',
        details: payload?.details || '',
      });
    }

    return payload;
  }

  return {
    get isAuthenticated() {
      return Boolean(accessToken);
    },

    setAccessToken(token) {
      accessToken = String(token || '').trim();
    },

    async select(table, { order = '', select = '*', filters = {} } = {}) {
      const params = new URLSearchParams();
      params.set('select', select);
      if (order) params.set('order', order);
      for (const [column, condition] of Object.entries(filters)) {
        params.set(column, condition);
      }
      return request(`/rest/v1/${encodeURIComponent(table)}?${params.toString()}`);
    },

    async insert(table, row, { returning = true } = {}) {
      return request(`/rest/v1/${encodeURIComponent(table)}`, {
        method: 'POST',
        body: row,
        prefer: returning ? 'return=representation' : 'return=minimal',
      });
    },

    async update(table, id, patch) {
      const params = new URLSearchParams({ id: `eq.${id}` });
      return request(`/rest/v1/${encodeURIComponent(table)}?${params.toString()}`, {
        method: 'PATCH',
        body: patch,
        prefer: 'return=representation',
      });
    },

    async remove(table, id) {
      const params = new URLSearchParams({ id: `eq.${id}` });
      return request(`/rest/v1/${encodeURIComponent(table)}?${params.toString()}`, {
        method: 'DELETE',
        prefer: 'return=minimal',
      });
    },

    async signInWithPassword(email, password) {
      const session = await request('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: { email, password },
      });
      if (!session?.access_token) {
        throw new SupabaseRequestError('Authentication succeeded without an access token.');
      }
      accessToken = session.access_token;
      return session;
    },

    async signOut() {
      if (!accessToken) return;
      try {
        await request('/auth/v1/logout', { method: 'POST' });
      } finally {
        accessToken = '';
      }
    },
  };
}

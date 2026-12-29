import test from 'node:test';
import assert from 'node:assert/strict';
import { createSupabaseClient, SupabaseRequestError } from '../js/services/supabaseClient.js';
import { createRepository } from '../js/data/repository.js';

function createMockFetch(handler) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, init });
    const res = await handler(url, init);
    return {
      ok: res.status >= 200 && res.status < 300,
      status: res.status,
      text: async () => (res.body !== undefined ? JSON.stringify(res.body) : ''),
    };
  };
  return { fetchImpl, calls };
}

test('supabaseClient: builds PostgREST queries, auth headers, and session lifecycle cleanly', async () => {
  const { fetchImpl, calls } = createMockFetch(async (url, init) => {
    if (url.includes('/auth/v1/token')) {
      return { status: 200, body: { access_token: 'jwt-staff-token-123' } };
    }
    if (url.includes('/auth/v1/logout')) {
      return { status: 204 };
    }
    if (init.method === 'GET') {
      return { status: 200, body: [{ id: '1', title: 'Calibration' }] };
    }
    return { status: 201, body: [{ id: 'new-1' }] };
  });

  const client = createSupabaseClient({
    url: 'https://demo.supabase.co/',
    anonKey: 'anon-key-xyz',
    fetchImpl,
  });

  const rows = await client.select('services', { order: 'sort_order.asc' });
  assert.equal(rows.length, 1);
  assert.equal(calls[0].url, 'https://demo.supabase.co/rest/v1/services?select=*&order=sort_order.asc');
  assert.equal(calls[0].init.headers.apikey, 'anon-key-xyz');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer anon-key-xyz');

  await client.signInWithPassword('admin@sonju.ph', 'secret123');
  assert.equal(client.isAuthenticated, true);

  await client.insert('faqs', { question: 'Test?' });
  assert.equal(calls[2].init.headers.Authorization, 'Bearer jwt-staff-token-123');
  assert.equal(calls[2].init.headers.Prefer, 'return=representation');

  await client.signOut();
  assert.equal(client.isAuthenticated, false);
});

test('supabaseClient + repository: surfaces HTTP errors and handles 409 duplicate subscriber cleanly', async () => {
  const { fetchImpl } = createMockFetch(async (url) => {
    if (url.includes('/rest/v1/subscribers')) {
      return { status: 409, body: { code: '23505', message: 'duplicate key value' } };
    }
    return { status: 403, body: { message: 'Row level security policy violation' } };
  });

  const client = createSupabaseClient({
    url: 'https://demo.supabase.co',
    anonKey: 'anon-key-xyz',
    fetchImpl,
  });
  const repo = createRepository({ supabaseClient: client });
  assert.equal(repo.mode, 'supabase');

  const dup = await repo.subscribeNewsletter('existing@sonju.ph');
  assert.equal(dup.alreadySubscribed, true);

  await assert.rejects(
    () => repo.listInquiries(),
    (err) => err instanceof SupabaseRequestError && err.status === 403
  );
});

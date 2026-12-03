import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const manifest = JSON.parse(await readFile(new URL('../server.json', import.meta.url), 'utf8'));
const [{ url }] = manifest.remotes;
const protocol = '2025-11-25';
let nextId = 1;

async function request(method, params, notification = false) {
  const message = { jsonrpc: '2.0', method };
  if (!notification) message.id = nextId++;
  if (params !== undefined) message.params = params;

  const response = await fetch(url, {
    method: 'POST',
    redirect: 'error',
    headers: {
      Accept: 'application/json, text/event-stream',
      'Content-Type': 'application/json',
      'MCP-Protocol-Version': protocol,
    },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify(message),
  });
  assert.equal(response.status, notification ? 202 : 200, method);
  if (notification) return;

  const body = await response.json();
  assert.equal(body.id, message.id, method);
  assert.ok(body.result && !body.error && !body.result.isError, method);
  return body.result;
}

async function call(name, args) {
  const result = await request('tools/call', { name, arguments: args });
  assert.ok(result.structuredContent, name);
  return result.structuredContent;
}

const server = await request('initialize', {
  protocolVersion: protocol,
  clientInfo: { name: 'promosave-connection-check', version: '1.0.0' },
  capabilities: {},
});
assert.equal(server.serverInfo.name, 'promosave');
await request('notifications/initialized', undefined, true);

const { tools } = await request('tools/list');
assert.deepEqual(tools.map(tool => tool.name).sort(), ['check_promo_code', 'get_offer_details', 'search_offers']);
assert.ok(tools.every(tool => tool.annotations?.readOnlyHint === true));

const { offers } = await call('search_offers', { limit: 1 });
assert.ok(offers.length && offers[0].url.startsWith('https://promosave.ru/coupon/'));
assert.ok(!offers[0].endsAt || Date.parse(offers[0].endsAt) >= Date.now());

const details = await call('get_offer_details', { slugs: [offers[0].slug] });
assert.equal(details.offers[0]?.url, offers[0].url);
assert.deepEqual(details.unavailable, []);
console.log('PromoSave MCP is connected. Three read-only tools, live offer search and offer details verified.');

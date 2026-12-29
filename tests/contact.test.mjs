import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/contact.js';
import { sendForm } from '../lib/contact.js';

const SITE = 'https://site.example';
const realFetch = globalThis.fetch;
const contact = { form: 'contact', name: 'Ann', email: 'ann@example.com', subject: 'Hello', message: 'Hi there' };
afterEach(() => { globalThis.fetch = realFetch; });

const post = (body, { origin = SITE, env = { RESEND_API_KEY: 'test-key' } } = {}) =>
  onRequestPost({
    env,
    request: new Request(`${SITE}/api/contact`, {
      method: 'POST',
      headers: origin ? { Origin: origin } : {},
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  });

const stubFetch = (status = 200, body = { success: true }) => {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init, body: JSON.parse(init.body) });
    return new Response(JSON.stringify(body), { status });
  };
  return calls;
};

test('sends a contact message to the inbox with the visitor as reply-to', async () => {
  const calls = stubFetch();
  const response = await post(contact);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).success, true);
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].body.to, ['john@irishhypnotherapyconference.ie']);
  assert.equal(calls[0].body.reply_to, 'ann@example.com');
  assert.equal(calls[0].body.subject, 'IHC 2027 - Hello');
  assert.match(calls[0].body.text, /Hi there/);
  assert.equal(calls[0].init.headers.Authorization, 'Bearer test-key');
});

test('sends a newsletter sign-up with only an email address', async () => {
  const calls = stubFetch();
  assert.equal((await post({ form: 'newsletter', email: 'ann@example.com' })).status, 200);
  assert.match(calls[0].body.text, /ann@example\.com/);
});

test('ignores a recipient supplied by the visitor and keeps the subject on one line', async () => {
  const calls = stubFetch();
  await post({ ...contact, to: 'victim@example.com', subject: 'Hi\r\nBcc: victim@example.com' });
  assert.deepEqual(calls[0].body.to, ['john@irishhypnotherapyconference.ie']);
  assert.doesNotMatch(calls[0].body.subject, /[\r\n]/);
});

test('refuses bad requests without sending anything', async () => {
  const calls = stubFetch();
  const cases = [
    [await post(contact, { origin: 'https://other.example' }), 403],
    [await post(contact, { origin: null }), 403],
    [await post('not json'), 400],
    [await post('null'), 400],
    [await post({ ...contact, form: 'other' }), 400],
    [await post({ ...contact, email: 'nope' }), 400],
    [await post({ ...contact, message: ' ' }), 400],
    [await post({ ...contact, message: 'x'.repeat(8001) }), 400],
    [await post({ ...contact, message: 'x'.repeat(20001) }), 413],
    [await post(contact, { env: {} }), 503],
  ];
  cases.forEach(([response, status]) => assert.equal(response.status, status));
  assert.equal(calls.length, 0);
});

test('reports failure, without provider details, when Resend refuses or is unreachable', async t => {
  t.mock.method(console, 'error', () => {});
  stubFetch(403, { message: 'domain is not verified' });
  const refused = await post(contact);
  assert.equal(refused.status, 502);
  assert.doesNotMatch(await refused.text(), /verified/);
  globalThis.fetch = async () => { throw new Error('offline'); };
  assert.equal((await post(contact)).status, 502);
});

test('sendForm accepts only a confirmed send', async () => {
  stubFetch(200, { success: true });
  await sendForm(contact);
  stubFetch(200, { success: false });
  await assert.rejects(sendForm(contact));
  stubFetch(502, { success: false });
  await assert.rejects(sendForm(contact));
});

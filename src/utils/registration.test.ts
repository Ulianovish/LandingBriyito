import { describe, expect, test } from 'bun:test';
import { buildRegistrationPayload, componerWhatsapp, submitRegistration } from './registration';

const WEBHOOK = 'https://script.google.com/macros/s/TEST/exec';

function fakeFetch(response: Response) {
  const calls: Array<{ url: string; init: RequestInit }> = [];
  const impl = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return response;
  }) as unknown as typeof fetch;

  return { calls, impl };
}

describe('buildRegistrationPayload', () => {
  const now = new Date('2026-09-15T18:30:00Z');

  test('includes the origin so each registration lands on its own sheet tab', () => {
    const payload = buildRegistrationPayload(
      { name: 'Ana', email: 'ana@example.com', whatsapp: '+57 300 1234567' },
      'circulo',
      now
    );

    expect(payload).toEqual({
      name: 'Ana',
      email: 'ana@example.com',
      whatsapp: '+57 300 1234567',
      origen: 'circulo',
      timestamp: '2026-09-15T18:30:00.000Z'
    });
  });

  test('trims the spaces the visitor typed', () => {
    const payload = buildRegistrationPayload(
      { name: '  Ana  ', email: ' ana@example.com ', whatsapp: ' +57 300 1234567 ' },
      'masterclass',
      now
    );

    expect(payload.name).toBe('Ana');
    expect(payload.email).toBe('ana@example.com');
    expect(payload.whatsapp).toBe('+57 300 1234567');
  });

  test('leaves out the whatsapp field when the form does not ask for it', () => {
    const payload = buildRegistrationPayload(
      { name: 'Ana', email: 'ana@example.com' },
      'masterclass',
      now
    );

    expect(payload.whatsapp).toBeUndefined();
  });
});

describe('submitRegistration', () => {
  const payload = {
    name: 'Ana',
    email: 'ana@example.com',
    origen: 'circulo',
    timestamp: '2026-09-15T18:30:00.000Z'
  };

  test('posts without a Content-Type header, which is what Apps Script accepts cross-origin', async () => {
    const { calls, impl } = fakeFetch(new Response('{"ok":true}', { status: 200 }));

    await submitRegistration({ webhook: WEBHOOK, payload, fetchImpl: impl });

    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe(WEBHOOK);
    expect(calls[0].init.method).toBe('POST');
    expect(calls[0].init.headers).toBeUndefined();
    expect(JSON.parse(String(calls[0].init.body))).toEqual(payload);
  });

  test('reports failure when Apps Script answers ok:false with an HTTP 200', async () => {
    const { impl } = fakeFetch(
      new Response('{"ok":false,"error":"No llegaron datos"}', { status: 200 })
    );

    expect(await submitRegistration({ webhook: WEBHOOK, payload, fetchImpl: impl })).toEqual({
      ok: false,
      error: 'No llegaron datos'
    });
  });

  test('reports success when Apps Script answers ok:true', async () => {
    const { impl } = fakeFetch(new Response('{"ok":true}', { status: 200 }));

    expect(await submitRegistration({ webhook: WEBHOOK, payload, fetchImpl: impl })).toEqual({
      ok: true
    });
  });

  test('treats an HTTP 200 that is not JSON as a failure, because Apps Script answers errors with an HTML page', async () => {
    const paginaDeError = fakeFetch(
      new Response('<!DOCTYPE html><html>Se produjo un error en el script</html>', { status: 200 })
    );

    expect(
      await submitRegistration({ webhook: WEBHOOK, payload, fetchImpl: paginaDeError.impl })
    ).toEqual({
      ok: false
    });
  });

  test('treats JSON without an ok field as a failure', async () => {
    const otraCosa = fakeFetch(new Response('{"mensaje":"hola"}', { status: 200 }));

    expect(
      (await submitRegistration({ webhook: WEBHOOK, payload, fetchImpl: otraCosa.impl })).ok
    ).toBe(false);
  });
});

describe('componerWhatsapp', () => {
  test('une el indicativo del país con el número que escribió la persona', () => {
    expect(componerWhatsapp('+57', '300 123 4567')).toBe('+57 300 123 4567');
  });

  test('no repite el indicativo cuando la persona también lo escribe', () => {
    expect(componerWhatsapp('+57', '+57 300 123 4567')).toBe('+57 300 123 4567');
    expect(componerWhatsapp('+52', '52 55 1234 5678')).toBe('+52 55 1234 5678');
  });

  test('quita los espacios sobrantes', () => {
    expect(componerWhatsapp('+57', '  300   1234567 ')).toBe('+57 300 1234567');
  });

  test('devuelve cadena vacía si no hay número', () => {
    expect(componerWhatsapp('+57', '   ')).toBe('');
  });
});

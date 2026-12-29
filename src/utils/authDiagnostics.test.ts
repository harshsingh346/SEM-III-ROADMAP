import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractAuthErrorCode,
  formatAuthErrorMessage,
  isInAppBrowser,
} from './authDiagnostics';

test('isInAppBrowser detects embedded WebViews while ignoring Chrome and Safari', () => {
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Instagram 310.0.0.0'),
    true
  );
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (Linux; Android 13; Pixel 7; wv) AppleWebKit/537.36'),
    true
  );
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) FBAN/FBIOS;FBAV/440.0'),
    true
  );
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/126.0.0.0 Mobile Safari/537.36'),
    false
  );
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) Version/17.0 Safari/605.1.15'),
    false
  );
});

test('formatAuthErrorMessage returns actionable guidance per Firebase Auth code', () => {
  assert.equal(formatAuthErrorMessage('auth/popup-closed-by-user'), null);
  assert.equal(formatAuthErrorMessage('auth/cancelled-popup-request'), null);

  const blocked = formatAuthErrorMessage('auth/popup-blocked');
  assert.ok(blocked);
  assert.equal(blocked.suggestRedirect, true);
  assert.ok(blocked.message.includes('Redirect'));

  const unauth = formatAuthErrorMessage('auth/unauthorized-domain', 'my-app.vercel.app');
  assert.ok(unauth);
  assert.equal(unauth.suggestRedirect, false);
  assert.ok(unauth.message.includes('my-app.vercel.app'));
  assert.ok(unauth.message.includes('Authorized domains'));

  const fallback = formatAuthErrorMessage('auth/some-other-error');
  assert.ok(fallback);
  assert.ok(fallback.message.includes('auth/some-other-error'));
  assert.equal(fallback.suggestRedirect, true);
});

test('extractAuthErrorCode reads Firebase-style error objects safely', () => {
  assert.equal(extractAuthErrorCode({ code: 'auth/popup-blocked' }), 'auth/popup-blocked');
  assert.equal(extractAuthErrorCode(new Error('boom')), '');
  assert.equal(extractAuthErrorCode(null), '');
});

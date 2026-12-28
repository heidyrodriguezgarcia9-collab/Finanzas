import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveAuthDomain, prefersRedirect, googleAuthError } from '../src/authFlow.ts'

const prod = 'finanzas-azure.vercel.app'
test('same-origin handler is opt-in and never used on preview domains', () => {
  assert.equal(resolveAuthDomain(prod, prod), prod)
  assert.equal(resolveAuthDomain(prod), 'finanzas-heidy.firebaseapp.com')
  assert.equal(resolveAuthDomain('preview.vercel.app', prod), 'finanzas-heidy.firebaseapp.com')
})
test('mobile and standalone use same-origin redirects; desktop uses popup', () => {
  assert.equal(prefersRedirect(true, 'iPhone', 5, false), true)
  assert.equal(prefersRedirect(true, 'Macintosh', 5, false), true)
  assert.equal(prefersRedirect(true, 'Android', 4, false), true)
  assert.equal(prefersRedirect(true, 'Desktop', 0, true), true)
  assert.equal(prefersRedirect(true, 'Desktop', 0, false), false)
  assert.equal(prefersRedirect(false, 'iPhone', 5, true), false)
})
test('errors are handled without revealing raw Firebase details', () => {
  assert.match(googleAuthError({ code: 'auth/popup-blocked' }, true), /sin ventana emergente/)
  assert.match(googleAuthError({ code: 'auth/unauthorized-domain' }, false), /finanzas-azure/)
  assert.match(googleAuthError({ code: 'auth/popup-closed-by-user' }, false), /Safari o Chrome/)
  assert.equal(googleAuthError({ code: 'unknown', message: 'private' }, true), 'No se pudo completar el acceso con Google. Inténtalo de nuevo.')
})

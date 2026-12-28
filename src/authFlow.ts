const defaultAuthDomain = 'finanzas-heidy.firebaseapp.com'

/**
 * Keep the existing Firebase auth handler on localhost/preview URLs. Use the
 * same-origin proxy only on the explicitly configured and authorized hostname.
 */
export function resolveAuthDomain(hostname: string, configuredDomain?: string) {
  return configuredDomain && configuredDomain === hostname
    ? configuredDomain
    : defaultAuthDomain
}

export function prefersRedirect(
  sameOrigin: boolean,
  userAgent: string,
  maxTouchPoints: number,
  standalone: boolean,
) {
  const mobile = /Android|iPhone|iPad|iPod/i.test(userAgent)
  const touchMac = /Macintosh/i.test(userAgent) && maxTouchPoints > 1
  return sameOrigin && (mobile || touchMac || standalone)
}

export function googleAuthError(error: unknown, sameOrigin: boolean) {
  const code = typeof error === 'object' && error !== null && 'code' in error
    ? String(error.code)
    : ''
  switch (code) {
    case 'auth/unauthorized-domain':
      return 'Este enlace no está autorizado para iniciar sesión. Abre finanzas-azure.vercel.app.'
    case 'auth/popup-blocked':
      return sameOrigin
        ? 'El navegador bloqueó la ventana. Prueba entrar sin ventana emergente.'
        : 'El navegador bloqueó la ventana. Abre la app directamente en Safari o Chrome y vuelve a intentar.'
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return sameOrigin
        ? 'No se completó el acceso con Google. Inténtalo de nuevo o entra sin ventana emergente.'
        : 'No se completó el acceso con Google. Abre la app directamente en Safari o Chrome y vuelve a intentar.'
    case 'auth/web-storage-unsupported':
      return 'No se pudo guardar la sesión en este navegador. Abre la app en una pestaña normal de Safari o Chrome.'
    case 'auth/network-request-failed':
      return 'No se pudo conectar con Google. Comprueba tu conexión e inténtalo de nuevo.'
    default:
      return 'No se pudo completar el acceso con Google. Inténtalo de nuevo.'
  }
}

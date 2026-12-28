## Inicio de sesión con Google en iOS

El código conserva el popup en escritorio y admite redirección en móviles y apps instaladas, usando el mismo origen para el manejador de Firebase. Para activar el nuevo flujo de forma segura:

1. Firebase Authentication → Settings → Authorized domains: confirmar `finanzas-azure.vercel.app`.
2. Google Cloud → APIs & Services → Credentials → cliente OAuth web asociado al proveedor Google de Firebase: agregar `https://finanzas-azure.vercel.app/__/auth/handler` como URI de redireccionamiento autorizado. Conservar los URI existentes.
3. En Vercel, configurar `VITE_FIREBASE_AUTH_DOMAIN=finanzas-azure.vercel.app` (solo producción) y volver a desplegar. `vercel.json` reenvía las solicitudes al manejador original de Firebase.
4. Verificar que `/__/auth/iframe` y `/__/auth/handler` se sirven desde el dominio de producción sin redirección externa (el handler requiere los parámetros de una sesión real).
5. Probar el acceso completo, cerrar y reabrir Safari y la app de pantalla de inicio, y comprobar que el usuario y los datos corresponden al espacio habitual. Probar también el popup de escritorio.

El dominio configurado se utiliza únicamente cuando coincide con el hostname actual; las otras URL conservan el flujo anterior. Para revertir el nuevo flujo, quitar la variable de Vercel y volver a desplegar. No es necesario cambiar Firestore, el proyecto de Firebase ni los registros financieros.

Referencias: [Firebase: opciones para signInWithRedirect](https://firebase.google.com/docs/auth/web/redirect-best-practices), [Vercel: rewrites externos](https://vercel.com/docs/routing/rewrites).

# Reservas del estudio

Sistema propio de reservas para `/rent` y `/fi/studion-vuokraus`. Reemplaza el
formulario de Tally **solo cuando se activa**: mientras `STUDIO_BOOKING_ENABLED`
no sea `true`, la web sigue igual que antes.

## Qué hace

- **`/rent` y `/fi/studion-vuokraus`**: calendario con horas libres, precio y
  solicitud, sin cuenta. Hasta 4 horas en un día; más horas, varios días o todas
  las semanas se arreglan por email.
- **`/rental-booking/…`**: página privada del cliente (el enlace es la llave):
  estado, datos de pago, mensajes, aceptar un cambio de horario y cancelar.
- **`/panel`**: panel del dueño. Se entra con un enlace que llega por email.

Una solicitud no ocupa el horario. Se ocupa al aceptarla (48 horas, hasta que
llega el pago), al confirmarla, o mientras hay un cambio de horario propuesto.
La base de datos impide que dos reservas ocupen la misma hora.

## Configuración (Vercel → Settings → Environment Variables)

| Variable | Qué es |
|---|---|
| `DATABASE_URL` | Base Postgres. En Vercel: Storage → Create → Neon la carga sola. Las tablas se crean la primera vez que se usa. |
| `BOOKING_SECRET` | Texto al azar de 32 caracteres o más (`openssl rand -base64 32`). Si cambia, dejan de servir los enlaces ya enviados. |
| `SMTP_URL` | Correo de salida. Con Gmail: `smtps://tangoclubhelsinki%40gmail.com:CONTRASEÑA@smtp.gmail.com`, con una *contraseña de aplicación* de Google, sin espacios. |
| `MAIL_FROM` | Opcional. Remitente, por defecto `Tango Club Helsinki <tangoclubhelsinki@gmail.com>`. |
| `STUDIO_ADMIN_EMAILS` | Emails que pueden entrar al panel y reciben los avisos, separados por coma. |
| `PAYMENT_RECIPIENT`, `PAYMENT_IBAN`, `PAYMENT_BIC` | Datos para la transferencia (BIC opcional). |
| `STUDIO_ACCESS_INSTRUCTIONS` | Opcional. Cómo entrar al estudio; va en el email de confirmación. |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` | Opcional. Para que las reservas confirmadas aparezcan en «Sala Tango Club - ocupada». |
| `STUDIO_BOOKING_ENABLED` | `true` para mostrar el sistema nuevo a los visitantes. |

Son datos privados: van en Vercel, nunca en el repositorio, que es público.
Después de cambiar una variable hay que volver a desplegar.

### Google Calendar

1. En Google Cloud: crear un proyecto, activar **Google Calendar API**, crear una
   **cuenta de servicio** y una clave JSON.
2. `client_email` va en `GOOGLE_SERVICE_ACCOUNT_EMAIL` y `private_key` en
   `GOOGLE_PRIVATE_KEY`.
3. Compartir el calendario «Sala Tango Club - ocupada» con ese email, con permiso
   para **hacer cambios en los eventos**.

Ese calendario es público, por eso los eventos llevan solo el código de la
reserva, nunca el nombre ni el contacto del cliente.

La web lee los calendarios por su dirección pública, así que un evento que
agregues a mano puede tardar en verse como ocupado.

### Orden para activarlo

1. Cargar las variables, menos `STUDIO_BOOKING_ENABLED`, y desplegar.
2. Entrar a `/panel` y agregar una reserva de prueba.
3. Poner `STUDIO_BOOKING_ENABLED=true`, desplegar y hacer una solicitud real.
4. Para volver a Tally, borrar esa variable y desplegar.

## Código

- `src/lib/studioBooking.ts`: reglas compartidas (horarios, límite, precios).
- `api/studio/`: `public` (disponibilidad y solicitud), `booking` (cliente),
  `admin` (panel). `api/_studio/`: base de datos, emails, Google y sesiones.
- Los archivos de `src` que usa la API se importan con ruta relativa y `.js`.
- Pruebas: `NO_SERVER=1 npx playwright test tests/studio-booking.spec.ts`.

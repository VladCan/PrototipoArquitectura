# Documentación del Endpoint: Enviar Notificación por Correo

---

## POST `/api/notifications`

Envía un correo electrónico de notificación al usuario según el tipo especificado.

---

### 🔐 Autenticación

Este endpoint **requiere autenticación** mediante el middleware `authMiddleware`.

---

### 📥 Cuerpo del Request (JSON)

| Campo   | Tipo                | Descripción                                                  | Obligatorio |
|---------|---------------------|--------------------------------------------------------------|-------------|
| email   | `string`            | Correo electrónico del destinatario                          | Sí          |
| nombre  | `string`            | Nombre del usuario para personalizar el mensaje              | Sí          |
| tipo    | `string`            | Tipo de notificación. Debe ser uno de los valores soportados | Sí          |
| extra   | `object` (opcional) | Datos adicionales para la plantilla (depende del tipo)       | No          |

---

### 📑 Tipos de Notificación Soportados

| Tipo                | Descripción                                        | Campos `extra` necesarios                |
|---------------------|---------------------------------------------------|------------------------------------------|
| `bienvenida`        | Correo de bienvenida al usuario                    | Ninguno                                  |
| `inscripcionExitosa`| Confirmación de inscripción a un evento            | `evento` (string), `fecha` (string)      |
| `eliminacionInscripcion` | Notificación de cancelación de inscripción     | `evento` (string)                        |
| `solicitudAceptada` | Aceptación de solicitud a academia                 | `academia` (string)                      |
| `solicitudRechazada`| Rechazo de solicitud a academia                     | `academia` (string)                      |
| `recordatorioEvento` | Recordatorio de evento                              | `evento` (string), `fecha` (string), `hora` (string) |

---

### 📤 Ejemplo de Request

```json
{
  "email": "juan@example.com",
  "nombre": "Juan",
  "tipo": "inscripcionExitosa",
  "extra": {
    "evento": "Curso de IA",
    "fecha": "10 de junio a las 18:00"
  }
}

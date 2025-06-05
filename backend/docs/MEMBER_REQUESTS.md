## Crear solicitud de inclusión familiar

**URL:**  
`POST /member-requests/new-familiar`

**Descripción:**  
Registra una nueva solicitud para incluir a un familiar como miembro.  
- Primero crea una cuenta `Auth`+`User` con rol `GUEST`.  
- Luego crea un registro en `member_request` y otro en `member_inclusion_request` asociado a ese user.

**Middleware:**  
`authMiddleware` (requiere JWT válido en cookie `token`)

**Cuerpo de la petición (JSON):**

| Campo            | Tipo    | Obligatorio | Descripción                                                      |
|------------------|---------|-------------|------------------------------------------------------------------|
| `documentType`   | string  | sí          | `"DNI" \| "CE" \| "PASSPORT"`                                    |
| `documentId`     | string  | sí          | Número de documento del nuevo miembro                             |
| `birthDate`      | string  | sí          | Fecha de nacimiento (formato ISO 8601)                             |
| `names`          | string  | sí          | Nombres del nuevo miembro                                          |
| `lastnames`      | string  | sí          | Apellidos del nuevo miembro                                        |
| `memberTypeId`   | number  | sí          | ID del `MemberType` al que pertenece este familiar                |
| `email`          | string  | sí          | Correo para la nueva cuenta `Auth`                                 |
| `username`       | string  | sí          | Nombre de usuario para la nueva cuenta `Auth`                      |
| `password`       | string  | sí          | Contraseña para la nueva cuenta `Auth`                              |
| `phone`          | string  | no          | Teléfono del nuevo miembro                                          |
| `reason`         | string  | sí          | Motivo de la solicitud de inclusión                                 |

documentType (string, obligatorio) – Uno de: "DNI", "CE", "PASSPORT".

documentId (string, obligatorio) – Número de documento.

birthDate (fecha, obligatorio) – Fecha de nacimiento (YYYY-MM-DD).

names (string, obligatorio) – Nombres del nuevo miembro.

lastnames (string, obligatorio) – Apellidos del nuevo miembro.

memberTypeId (integer, obligatorio) – ID del tipo de miembro (p.ej. “TITULAR” o “CÓNYUGUE”).

email (string, obligatorio) – Correo que se usará para la cuenta Auth.

username (string, obligatorio) – Nombre de usuario para la nueva cuenta.

password (string, obligatorio) – Contraseña para la nueva cuenta.

phone (string, opcional) – Teléfono del nuevo miembro.

reason (string, obligatorio) – Motivo breve de la solicitud.

**Ejemplo:**

```json
{
  "documentType": "DNI",
  "documentId": "12345678",
  "birthDate": "1990-05-20",
  "names": "Juan",
  "lastnames": "Pérez",
  "memberTypeId": 2,
  "email": "juan.perez@example.com",
  "username": "juanperez",
  "password": "passwordSegura123",
  "phone": "987654321",
  "reason": "Incluir cónyuge"
}
```
Respuesta exitosa (201):

{
  "memberRequestId": 42
}
memberRequestId es el ID del nuevo registro en member_request.

Códigos de respuesta:

201 Created – Solicitud procesada con éxito; retorna { memberRequestId }.

400 Bad Request – Validación Zod fallida o error de negocio (p.ej. correo ya registrado, memberTypeId inválido).

401 Unauthorized – JWT ausente o inválido.

500 Internal Server Error – Error inesperado en el servidor.

> **Nota importante:**  
> - La llamada a `AuthService.register` se hace **antes** de la transacción para crear la cuenta. Si por alguna razón el proceso interno de creación de usuario o solicitud falla luego, la cuenta `Auth` ya se habrá creado.  
> - Si necesitas que todo (Auth + User + solicitudes) se deshaga atomically en caso de error, tendrías que adaptar `AuthService.register` para aceptar un `tx` y usar la misma transacción de Drizzle. En la implementación mostrada, la cuenta `Auth` se crea fuera de ese `tx`, por simplicidad.  
> - Ajusta el enum `documentType` en tiempo de compilación de Zod para que coincida exactamente con tu definición real.




# Endpoints de solicitudes de membresía

## POST /member-requests/excludeFamiliar

**Descripción**  
Crea una nueva solicitud para excluir a un familiar (miembro) de la membresía.

**Headers**  
- `Authorization: Bearer <token>` (cookie `token`, validado por `authMiddleware`)

**Body (JSON)**  
```json
{
  "memberToExclude": 123,        // Identificador del miembro a excluir
  "reasonToExclude": "Motivo..." // Razón de la exclusión (max 250 caracteres)
}
memberToExclude (integer, obligatorio): ID del miembro que se desea excluir.

reasonToExclude (string, obligatorio): Explicación de la exclusión.

Respuesta exitosa (201)

{
  "requestId": 42
}

requestId: ID del member_request recién creado que acoge la solicitud de exclusión.

Errores comunes

400 Bad Request: Si el body no pasa la validación Zod.

400 Bad Request: Si falla la creación en base de datos.

401 Unauthorized: Si falta o es inválido el JWT/Cookie.
```

## GET `/member-requests/family`

**Descripción**  
Devuelve todas las solicitudes de inclusión familiar que haya generado el miembro actualmente autenticado.  
Cada elemento del arreglo incluye:

- `requestId` (integer): ID de la `member_request`.
- `isForInclusion` (boolean): siempre `true`, indica que es solicitud de inclusión.
- `referencedFullName` (string): nombre completo del usuario referenciado en la inclusión.
- `submissionDate` (date|null): fecha de envío de la solicitud.
- `requestState` (string|null): estado actual de la solicitud (`PENDING`, `REJECTED`, `APPROVED`, etc.).
- `memberTypeName` (string): nombre del `member_type` solicitado (p.ej. “TITULAR” o “CÓNYUGUE”).

**Headers**  
- `Authorization: Bearer <token>` (JWT emitido al iniciar sesión; validado por `authMiddleware`).

**Respuesta Exitosa (200)**  
```json
[
  {
    "requestId": 42,
    "isForInclusion": true,
    "referencedFullName": "María López",
    "submissionDate": "2024-05-12T00:00:00.000Z",
    "requestState": "PENDING",
    "memberTypeName": "CÓNYUGUE"
  },
  {
    "requestId": 37,
    "isForInclusion": true,
    "referencedFullName": "Pedro Gómez",
    "submissionDate": "2024-04-20T00:00:00.000Z",
    "requestState": "APPROVED",
    "memberTypeName": "HIJO"
  }
]














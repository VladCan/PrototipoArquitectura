## Obtener formatos de documento por MemberType

**URL:**  
`GET /member-types/:id/document-formats`

**Descripción:**  
Devuelve todos los registros de `DocumentFormat` asociados al `MemberType` cuyo ID se recibe como parámetro en la ruta.

- El endpoint requiere un token JWT válido (guardado en cookie `token`) para autenticar al usuario.
- Si el `id` en la ruta no es un número válido, responde con **400 Bad Request**.
- En caso de error interno, responde con **500 Internal Server Error**.

**Parámetros de ruta:**

| Parámetro | Tipo    | Descripción                                 |
|-----------|---------|---------------------------------------------|
| `id`      | number  | ID del `MemberType` cuyos formatos se consultan. |

**Ejemplo de petición:**

GET /member-types/3/document-formats
Cookie: token=<jwt_token>

cpp
Copiar
Editar

**Respuesta exitosa (200):**

```json
[
  {
    "id": 1,
    "isForInclusion": true,
    "name": "Cédula de identidad",
    "description": "Formato obligatorio para inclusión",
    "memberTypeForDocument": 3
  },
  {
    "id": 2,
    "isForInclusion": false,
    "name": "Recibo de servicios",
    "description": "Formato opcional para verificación",
    "memberTypeForDocument": 3
  }
]
Códigos de respuesta:

200 OK – Retorna un array de objetos DocumentFormat.

400 Bad Request – El id proporcionado no es un número válido.

500 Internal Server Error – Error inesperado en el servidor.

```
## Obtener MemberType (vinculos) REVISAR ROUTES PARA ASEGURARTE

**URL:**  
`GET /member-types/`

obtiene todos los tipos de miembro
gaa


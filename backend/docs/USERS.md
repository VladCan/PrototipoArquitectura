````markdown
## Obtener cuenta y perfil por solicitud de membresía

**URL**: `GET /users/by-membership-application/:id`  
**Autenticación**: Sí (JWT)  

### Parámetros de ruta
- `id` (number, _requerido_): ID de la `membershipApplication`

### Descripción
Devuelve los datos de autenticación y, si existe, el perfil de usuario asociado a esa solicitud de membresía.

### Respuesta exitosa (200)
```json
{
  "auth": {
    "id": 123,
    "email": "usuario@dominio.com",
    "username": "usuario123",
    "role": "member",
    "isActive": true,
    "oauthProvider": null,
    "googleId": null
  },
  "user": {
    "id": 456,
    "name": "Juan",
    "lastname": "Pérez",
    "documentType": "DNI",
    "documentID": "12345678",
    "phoneNumber": "912345678",
    "birthDate": "1990-01-01",
    "gender": "male",
    "address": "Av. Ejemplo 123",
    "profilePictureURL": "https://..."
  }
}
````

### Error 404

```json
{ "message": "Not Found" }
```

```
```

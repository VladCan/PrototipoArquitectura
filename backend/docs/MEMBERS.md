## GET /members/search/titular

**Descripción**
Busca miembros de tipo **TITULAR** según criterios opcionales de apellido, nombre, subCode, email, tipo y número de documento. Todos los parámetros se usan como comodines (%valor%).

**URL**

```
GET /members/search/titular
```

**Query params** (todos opcionales):

* `lastname`
* `name`
* `subCode`
* `email`
* `documentType`
* `documentId`

**Headers**

```
Authorization: Bearer <token>
```

**Respuesta 200**

```json
[
  {
    "membershipId":"4",
    "subCode": "CLUB-20250510-000123-X7F4-M001",
    "fullName": "Ana García",
    "documentType": "DNI",
    "documentId": "87654321",
    "email": "ana.garcia@example.com"
  },
  …
]
```

**Errores**

* 401 Unauthorized si falta o es inválido el token.
* 500 Internal Server Error en caso de fallo.

## GET `/members/first-payment`

**Autenticación requerida:** Sí

Indica si el usuario autenticado ya pagó la **cuota de ingreso**.

* Devuelve `{ paid: false }` si el estado de la membresía activa es `PRE_ADMITTED`.
* Devuelve `{ paid: true }` si el estado es otro (por ejemplo, `ACTIVE`, `ON_REVISION`, `ENDED`).
* Si el usuario no tiene membresía activa o no existe, también se asume que no ha pagado (`false`).

### Ejemplo de respuesta

```json
{
  "paid": true
}
```

### Errores comunes

* `401 Unauthorized`:

  * `"No autenticado"`
* `500 Internal Server Error`:

  * Si ocurre una excepción inesperada al consultar los datos.

## GET `http://localhost:3000/api/members/membership-overview`

**Autenticación requerida:** Sí

Retorna un resumen de la membresía activa del usuario autenticado, incluyendo códigos, estado y desglose de deuda actual por cuotas, mora y otros conceptos.

### Ejemplo de respuesta

```json
{
  "idMembership": 12,
  "codeMembership": "MBR-2023-001",
  "subCodeMember": "001-A",
  "startDate": "2023-08-15T00:00:00.000Z",
  "state": "ACTIVE",
  "pendingDebt": 150.0,
  "feeDebt": 100.0,
  "moratoriumDebt": 30.0,
  "othersDebt": 20.0,
  "profilePictureURL":"hola.com"
}
```

### Errores comunes

* `401 Unauthorized`:

  * `"No autenticado"`

* `400 Bad Request`:

  * `"Usuario no encontrado"`
  * `"No tiene membresía activa"`
  * `"Membresía no encontrada"`
  * `"Registro de Member no encontrado"`

## GET `http://localhost:3000/api/members/familiars`

**Autenticación requerida:** Sí

Retorna una lista de los otros miembros activos  que pertenecen a la misma membresía activa que el usuario autenticado. Se excluye al usuario solicitante.

### Ejemplo de respuesta

```json
[
  {
    "idAuth": 201,
    "idUser": 45,
    "idMember": 45,
    "subCode": "002-B",
    "membershipCode": "MBR-2023-001",
    "name": "María",
    "lastname": "Pérez",
    "profilePictureURL": "https://cdn.example.com/profile/maria.jpg",
    "memberTypeName": "CÓNYUGE",
    "memberTypeId": 2
  },
  {
    "idAuth": 202,
    "idUser": 46,
    "idMember": 46,
    "subCode": "002-C",
    "membershipCode": "MBR-2023-001",
    "name": "Lucía",
    "lastname": "García",
    "profilePictureURL": null,
    "memberTypeName": "PRIMO",
    "memberTypeId": 3
  }
]
```

### Errores comunes

* `401 Unauthorized`:

  * `"No autenticado correctamente"`

* `400 Bad Request`:

  * `"Usuario no encontrado para este accountID"`
  * `"Este usuario no es un miembro registrado"`
  * `"No se encontró membresía activa para este miembro"`

## `.../api/members/by-type?typeId=?`
Lista miembros por tipo de miembro en query (parametro en URL) "typeId" <- id del tipo de miembro que desees, ejm del CONYUGUE, PRIMO 



#### `POST /membership/suspendByMember`

> **Descripción**
> Permite a un miembro (titular o cónyuge) solicitar la **suspensión** de su membresía.
> Inserta un registro en `membershipChangeRequest` con:
>
> * `requestState` = **PENDING**
> * `type` = **SUSPENSION**
> * `madeByAMember` = **true**
> * `submissionDate` = fecha-hora actual
> * `memberReason` = texto opcional
> * `changeStartDate`, `changeEndDate` = según el body

##### URL

```
POST /membership/suspendByMember
```

##### Headers

```
Authorization: Bearer <token>
Content-Type: application/json
```

##### Body (JSON)

```json
{
  "membership":       123,               // ID de la membresía
  "memberReason":     "Viaje largo",     // opcional
  "changeStartDate":  "2025-06-01",      // YYYY-MM-DD
  "changeEndDate":    "2025-08-01"       // opcional
}
```

##### Respuesta 201

```json
{
  "id":              45,
  "membership":      123,
  "requestState":    "PENDING",
  "type":            "SUSPENSION",
  "madeByAMember":   true,
  "memberReason":    "Viaje largo",
  "submissionDate":  "2025-05-15T14:23:00.000Z",
  "resolutionDate":  null,
  "managerNotes":    null,
  "changeStartDate": "2025-06-01",
  "changeEndDate":   "2025-08-01"
}
```

##### Errores comunes

* **400 Bad Request**

  * Falta algún campo requerido o formato inválido.
  * Mensaje: `{ "error": "<detalle del problema>" }`.

---

#### `POST /membership/disaffiliateByMember`

> **Descripción**
> Permite a un miembro solicitar la **desafiliación** (anulación) de su membresía.
> Inserta un registro en `membershipChangeRequest` con:
>
> * `requestState` = **PENDING**
> * `type` = **DISAFFILIATION**
> * `madeByAMember` = **true**
> * `submissionDate` = fecha-hora actual
> * `memberReason` = texto opcional
> * `changeStartDate` = según el body

##### URL

```
POST /membership/disaffiliateByMember
```

##### Headers

```
Authorization: Bearer <token>
Content-Type: application/json
```

##### Body (JSON)

```json
{
  "membership":      123,            // ID de la membresía
  "memberReason":    "Cambio de país", 
  "changeStartDate": "2025-07-01"    // YYYY-MM-DD
}
```

##### Respuesta 201

```json
{
  "id":              46,
  "membership":      123,
  "requestState":    "PENDING",
  "type":            "DISAFFILIATION",
  "madeByAMember":   true,
  "memberReason":    "Cambio de país",
  "submissionDate":  "2025-05-15T14:30:00.000Z",
  "resolutionDate":  null,
  "managerNotes":    null,
  "changeStartDate": "2025-07-01",
  "changeEndDate":   null
}
```

##### Errores comunes

* **400 Bad Request**

  * Petición malformada o datos inválidos.
  * Respuesta: `{ "error": "<detalle del error>" }`.


### `GET /membership/changeRequests`

**Descripción**
Lista **todas** las solicitudes de cambio (suspensiones y desafiliaciones), ordenadas por `submissionDate` descendente.

**URL**

```
GET /membership/changeRequests
```

**Headers**

```
Authorization: Bearer <token>
```

**Respuesta 200**

```json
[
  {
    "id": 12,
    "membership": 5,
    "requestState": "PENDING",
    "type": "SUSPENSION",
    "madeByAMember": true,
    "memberReason": "Vacaciones",
    "submissionDate": "2025-05-10T14:00:00Z",
    "changeStartDate": "2025-06-01",
    "changeEndDate": "2025-08-01"
  },
  /* ... */
]
```

---

### `POST /membership/:id/approve`

**Descripción**
Para el responsable de membresías: **aprueba** una solicitud de cambio (suspensión o desafiliación). Si `changeStartDate` ya pasó, marca todos los registros de `membership_x_member` de esa membresía con `endDate = changeStartDate` y `reasonToEnd = type`.

**URL**

```
POST /membership/:id/approve
```

**Headers & Query**

```
Authorization: Bearer <token>
```

No query params; `:id` es el ID de la solicitud.

**Respuesta 200**

```json
{ "requestId": 12 }
```

---

### `POST /membership/:id/reject`

**Descripción**
Para el responsable: **rechaza** una solicitud de cambio. Solo actualiza su `requestState` a **REJECTED** y anota `resolutionDate`.

**URL**

```
POST /membership/:id/reject
```

**Headers**

```
Authorization: Bearer <token>
```

**Respuesta 200**

```json
{ "requestId": 12 }
```

---

### `POST /membership/managerChangeRequest`

**Descripción**
Para el responsable: crea **y aprueba** inmediatamente un cambio de membresía. Inserta un registro en estado **APPROVED**, tipo `SUSPENSION` o `DISAFFILIATION`, con `madeByAMember = false`, anotaciones del gestor y fechas de resolución al momento.

**URL**

```
POST /membership/managerChangeRequest
```

**Headers**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body (JSON)**

```json
{
  "membership":       number,
  "type":             "SUSPENSION" | "DISAFFILIATION",
  "managerNotes":     "string",      // (opcional)
  "changeStartDate":  "YYYY-MM-DD",
  "changeEndDate":    "YYYY-MM-DD"   // (opcional para suspensión)
}
```

**Respuesta 201**

```json
{
  "id":              number,
  "membership":      number,
  "requestState":    "APPROVED",
  "type":            "SUSPENSION" | "DISAFFILIATION",
  "madeByAMember":   false,
  "memberReason":    null,
  "submissionDate":  "ISO date",
  "resolutionDate":  "ISO date",
  "managerNotes":    "string | null",
  "changeStartDate": "YYYY-MM-DD",
  "changeEndDate":   "YYYY-MM-DD | null"
}
```

---

> **Nota**:
>
> * Todos los endpoints están protegidos por `authMiddleware`.
> * Las fechas se envían en formato ISO-8601 o `"YYYY-MM-DD"`.
> * Las constantes numéricas de enums (`requestState[0]`, `membershipChangeType[1]`, etc.) se manejan internamente; el cliente usa las cadenas.


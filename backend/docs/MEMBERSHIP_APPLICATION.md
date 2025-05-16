

## `/membership-applications/newMemberApplication`

### Descripción

Crea una nueva **solicitud de inclusión** al club.
Orquesta una transacción que:

1. Inserta un registro en `member_request` con estado **PENDING**.
2. Busca el tipo de miembro “TITULAR” (DEBE EXISTIR) y crea el registro en `member_inclusion_request` para el solicitante.
3. (Opcional) Si viene **partnerInclusion**, crea una segunda `member_request` y `member_inclusion_request` para el cónyuge con tipo “CÓNYUGUE” (DEBE EXISTIR).
4. Inserta dos recomendaciones en `rec_member` (AUNQUE VENGAN VACÍAS DEL FORMULARIO SON OBLIGATORIAS), asociando automáticamente el `memberId` cuando el `subCodeInserted` coincida con un miembro existente.
5. Inserta un registro final en `membership_aplk` con los IDs generados.
6. Devuelve `{ id, idPosiblyPartner, applicantJobInfo, accountID, idRecommendationMember1, idRecommendationMember2 }`.

### URL

```
POST /member-requests/newMemberApplication
```

### Headers

| Nombre        | Valor              |
| ------------- | ------------------ |
| Authorization | `Bearer <token>`   |
| Content-Type  | `application/json` |

### Body (JSON)

```json
{
  "inclusion": {
    "newMemberDocumentType":  string, //debe coincidir con alguno del ENUM 
    "newMemberDocumentId":    string,
    "newMemberName":          string,
    "newMemberLastName":      string,
//el tipo es por defecto TITULAR
    "newMemberAddress":       string,
    "newMemberEmail":         string,
    "newMemberPhone":         string,
    "newMemberBirthDate":     "YYYY-MM-DD"
  },
  "partnerInclusion": {       // opcional
    /* mismo schema que inclusion */
  },
  "recommendation1": {
    "subCodeInserted":         string,  // subCode de miembro existente o null. Para que se asocie automáticamente al miembro debe coincidir totalmente con su subcode
    "namesAndLastNamesInserted": string
  },
  "recommendation2": {
    "subCodeInserted":         string,
    "namesAndLastNamesInserted": string
  },
  "applicantJobInfo":         string,
  
}
```

| Campo            | Tipo    | Descripción                                            |
| ---------------- | ------- | ------------------------------------------------------ |
| inclusion        | object  | Datos del solicitante                                  |
| partnerInclusion | object? | Datos del cónyuge (si aplica)                          |
| recommendation1  | object  | Primera recomendación (subCodeInserted o nombre libre) |
| recommendation2  | object  | Segunda recomendación                                  |
| applicantJobInfo | string  | Información laboral del solicitante                    |


### Ejemplo de petición

```bash
curl -X POST http://localhost:3000/member-requests/newMemberApplication \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "inclusion": {
      "newMemberDocumentType": "DNI",
      "newMemberDocumentId": "87654321",
      "newMemberName": "Ana",
      "newMemberLastName": "García",

      "newMemberAddress": "Av. Siempre Viva 123",
      "newMemberEmail": "ana.garcia@example.com",
      "newMemberPhone": "987654321",
      "newMemberBirthDate": "1990-01-15"
    },
    "recommendation1": {
      "subCodeInserted": "SUB-CARLOS-001",
      "namesAndLastNamesInserted": "Carlos Pérez"
    },
    "recommendation2": {
      "subCodeInserted": "SUB-MARIA-002",
      "namesAndLastNamesInserted": "María Gómez"
    },
    "applicantJobInfo": "Ingeniero de Sistemas",
  }'
```

### Respuesta exitosa (201)

```json
{
  "id": 10,
  "idPosiblyPartner": null,
  "applicantJobInfo": "Ingeniero de Sistemas",
  "accountID": 1, //depende del JWT enviado
  "idRecommendationMember1": 5,
  "idRecommendationMember2": 6
}
```

| Campo                   | Tipo    | Descripción                                |
| ----------------------- | ------- | ------------------------------------------ |
| id                      | number  | ID de la solicitud principal               |
| idPosiblyPartner        | number? | ID de la solicitud del cónyuge (si existe) |
| applicantJobInfo        | string  | Información laboral del solicitante        |
| accountID               | number  | ID del usuario que creó la solicitud       |
| idRecommendationMember1 | number  | ID de la primera recomendación             |
| idRecommendationMember2 | number  | ID de la segunda recomendación             |

---

*Para más detalles sobre los pasos internos puedes revisar la implementación en `services/membership_application_service.ts`*

## `/membership-applications/`

### GET /membership-applications/

**Descripción**
Devuelve un resumen de todas las solicitudes de membresía registradas en el sistema. Cada elemento incluye:

* **id**: Identificador de la solicitud.
* **applicantName**: Nombre del solicitante.
* **applicantLastName**: Apellido del solicitante.
* **submissionDate**: Fecha de envío de la solicitud.
* **requestState**: Estado actual de la solicitud (`PENDING`, `APPROVED`, etc.).
* **validRecommendations**: Cantidad de las dos recomendaciones que ya están registradas como miembros válidos (0, 1 o 2).

Los resultados se ordenan por **`submissionDate` descendente** (más recientes primero).

---

### Endpoint

```
GET /membership-applications/
```

> Este endpoint está montado bajo
>
> ```ts
> api.route("/membership-applications", membershipApplicationRouter);
> ```

### Autenticación

| Header        | Valor            |
| ------------- | ---------------- |
| Authorization | `Bearer <token>` |

### Respuesta 200 (application/json)

```json
[
  {
    "id": 7,
    "applicantName": "Ana",
    "applicantLastName": "García",
    "submissionDate": "2025-05-10T00:00:00.000Z",
    "requestState": "PENDING",
    "validRecommendations": 2
  },
  {
    "id": 6,
    "applicantName": "Luis",
    "applicantLastName": "Ramírez",
    "submissionDate": "2025-05-09T00:00:00.000Z",
    "requestState": "PENDING",
    "validRecommendations": 1
  }
  // …
]
```

| Campo                  | Tipo     | Descripción                                                                |
| ---------------------- | -------- | -------------------------------------------------------------------------- |
| `id`                   | `number` | ID de la solicitud de membresía.                                           |
| `applicantName`        | `string` | Nombre del solicitante (de `member_inclusion_request`).                    |
| `applicantLastName`    | `string` | Apellido del solicitante.                                                  |
| `submissionDate`       | `string` | Fecha ISO-8601 de envío de la solicitud (`member_request.submissionDate`). |
| `requestState`         | `string` | Estado actual de la solicitud (`member_request.requestState`).             |
| `validRecommendations` | `number` | Número de recomendaciones (de las dos) cuyo `memberId` no es nulo.         |

---

### Lógica de la consulta (Drizzle-ORM)

```ts
export const getMembershipApplications = async (): Promise<MembershipRequestSummary[]> =>
  db
    .select({
      id: memberRequest.id,
      applicantName: memberInclusionRequest.newMemberName,
      applicantLastName: memberInclusionRequest.newMemberLastName,
      submissionDate: memberRequest.submissionDate,
      requestState: memberRequest.requestState,
      validRecommendations: sql<number>`
        (
          SELECT
            (CASE WHEN rm1.member_id IS NOT NULL THEN 1 ELSE 0 END)
          + (CASE WHEN rm2.member_id IS NOT NULL THEN 1 ELSE 0 END)
          FROM membership_aplk AS ma
          LEFT JOIN rec_member AS rm1
            ON ma.idRecommendationMember1 = rm1.id
          LEFT JOIN rec_member AS rm2
            ON ma.idRecommendationMember2 = rm2.id
          WHERE ma.id = ${memberRequest.id}
        )
      `,
    })
    .from(memberRequest)
    .innerJoin(
      membershipApplication,
      eq(memberRequest.id, membershipApplication.id)
    )
    .innerJoin(
      memberInclusionRequest,
      eq(memberRequest.id, memberInclusionRequest.id)
    )
    .orderBy(desc(memberRequest.submissionDate));
```

> La subconsulta `validRecommendations` suma 1 por cada recomendación (`rec_member.member_id`) válida, permitiendo al frontend saber cuántas referencias de las dos corresponden realmente a miembros registrados.




## `GET /membership-applications/:id/detail`

> **Descripción**
> Recupera toda la información relevante de una solicitud de membresía específica, incluyendo:
>
> * Datos del solicitante (tipo y número de documento, nombre completo, fecha de nacimiento)
> * Contacto del solicitante (correo, teléfono, dirección)
> * Información laboral (`applicantJobInfo`)
> * Recomendaciones (códigos y nombres tal como los digitó el usuario)
> * Datos del cónyuge (si existe): mismo conjunto de campos que el solicitante
> * Metadatos de la solicitud (ID y fecha de envío)

---

### URL

```
GET /membership-applications/:id/detail
```

### Headers

```
Authorization: Bearer <token>
```

### Parámetros de ruta

| Parámetro | Tipo     | Descripción                                |
| --------- | -------- | ------------------------------------------ |
| `id`      | `number` | ID de la solicitud de membresía a detallar |

---

##### Respuesta 200 (application/json)

```json
{
  "applicationId": 10,
  "requestDate": "2025-05-15T14:23:00.000Z",
  "applicant": {
    "documentType": "DNI",
    "documentId": "87654321",
    "fullName": "Ana García",
    "birthDate": "1990-01-15"
  },
  "contact": {
    "email": "ana.garcia@example.com",
    "phone": "987654321",
    "address": "Av. Siempre Viva 123"
  },
  "jobInfo": "Ingeniero de Sistemas",
  "recommendations": [
    {
      "subCodeInserted": "SUB-CARLOS-001",
      "namesAndLastNamesInserted": "Carlos Pérez"
    },
    {
      "subCodeInserted": "SUB-MARIA-002",
      "namesAndLastNamesInserted": "María Gómez"
    }
  ],
  "partner": {
    "documentType": "DNI",
    "documentId": "11223344",
    "fullName": "Luis Ramírez",
    "birthDate": "1985-07-20",
    "email": "luis.ramirez@example.com",
    "phone": "999555666",
    "address": "Calle C 789",
    "requestDate": "2025-05-15T14:25:00.000Z"
  }
}
```

| Campo                       | Tipo                  | Descripción                                                  |
| --------------------------- | --------------------- | ------------------------------------------------------------ |
| `applicationId`             | `number`              | ID de la solicitud de membresía                              |
| `requestDate`               | `string` (ISO-8601)   | Fecha y hora de envío de la solicitud                        |
| `applicant`                 | `object`              | Información personal del solicitante                         |
| `documentType`              | `string`              | Tipo de documento (`DNI`, `CE`, etc.)                        |
| `documentId`                | `string`              | Número de documento                                          |
| `fullName`                  | `string`              | Nombre completo                                              |
| `birthDate`                 | `string` (YYYY-MM-DD) | Fecha de nacimiento                                          |
| `contact`                   | `object`              | Datos de contacto del solicitante                            |
| `email`                     | `string`              | Correo electrónico                                           |
| `phone`                     | `string`              | Teléfono                                                     |
| `address`                   | `string`              | Dirección                                                    |
| `jobInfo`                   | `string`              | Información laboral tal como la ingresó el usuario           |
| `recommendations`           | `array`               | Lista de dos objetos con las recomendaciones del solicitante |
| `subCodeInserted`           | `string`              | Sub-code tal como lo digitó el usuario                       |
| `namesAndLastNamesInserted` | `string`              | Nombres y apellidos de la recomendación                      |
| `partner`                   | `object?`             | Datos del cónyuge (solo si existe)                           |
| ...                         |                       | Mismos campos que `applicant` + contacto + `requestDate`     |

---

> **401 Unauthorized** si falta o es inválido el token.
> **404 Not Found** si no existe la solicitud con el `id` dado.
> **500 Internal Server Error** para errores inesperados.


## `POST /membership-applications/:id/approve`

**Descripción**
Aprueba una solicitud de membresía existente.
Esta operación, dentro de una transacción, realiza los siguientes pasos:

1. **Valida** que la `applicationId` exista en `membership_aplk`.
2. **Actualiza** el estado de la(s) `member_request` asociada(s) a `"APPROVED"`.
3. **Crea** uno o dos usuarios (`user`) a partir de los datos en `member_inclusion_request` (solicitante y, opcionalmente, cónyuge), asignándoles el mismo `accountID` de quien hizo la solicitud.
4. **Crea** los registros de miembro (`member`) correspondientes para cada usuario.
5. **Genera** y **asigna** un nuevo registro de `membership` en estado **PRE_ADMITTED** (para que luego el frontend sepa que debe mostrar la pantalla de pago y restringir las demás), calculando su `code` y vinculándolo a los nuevos miembros mediante `membership_x_member`.
6. Devuelve el `applicationId` y el `membershipId` de la membresía recién creada.

---

### URL

```
POST /membership-applications/:id/approve
```

> Montado en
>
> ```ts
> api.route("/membership-applications", membershipApplicationRouter);
> // dentro de membershipApplicationRouter:
> router.post("/:id/approve", authMiddleware, ctrl.approve);
> ```

### Headers

| Nombre        | Valor              |
| ------------- | ------------------ |
| Authorization | `Bearer <token>`   |
| Content-Type  | `application/json` |

### Parámetros de ruta

| Parámetro | Tipo     | Descripción                               |
| --------- | -------- | ----------------------------------------- |
| `id`      | `number` | ID de la solicitud de membresía a aprobar |

---

### Cuerpo de la petición

Este endpoint **no** espera cuerpo en el request; toda la información viene de la solicitud ya registrada.

---

### Respuesta exitosa (200)

```json
{
  "applicationId": 5,
  "membershipId": 12
}
```

| Campo           | Tipo     | Descripción                                       |
| --------------- | -------- | ------------------------------------------------- |
| `applicationId` | `number` | ID de la solicitud de membresía aprobada.         |
| `membershipId`  | `number` | ID de la nueva membresía creada en estado ACTIVE. |

---

### Errores comunes

* **400 Bad Request**

  ```json
  { "error": "Application no encontrada" }
  ```

  Se lanza si no existe ninguna solicitud con el `id` dado.

* **400 Bad Request**

  ```json
  { "error": "No se creó el usuario" }
  ```

  Falla al insertar el nuevo `user` a partir de los datos de inclusión.

* **400 Bad Request**

  ```json
  { "error": "No se creó el miembro" }
  ```

  Error al crear el registro en `member`.

* **400 Bad Request**

  ```json
  { "error": "No se creó la membresía" }
  ```

  Si el insert o la actualización del `membership` falla.

---

### Ejemplo de uso en cURL

```bash
curl -X POST http://localhost:3000/membership-applications/5/approve \
  -H "Authorization: Bearer <token>"
```

---

### Flujo interno resumido

```ts
export const approveMembershipApplication = async (applicationId: number) => {
  return db.transaction(async (tx) => {
    // 1) Leer application
    // 2) Leer memberInclusionRequest(s)
    // 3) UPDATE member_request -> APPROVED
    // 4) insertUserFromInclusion(...)
    // 5) insertMemberFromUser(...)
    // 6) createMembershipRecord(...) + update code
    // 7) assignMembershipToMember(...)
    // 8) Devolver { applicationId, membershipId }
  });
};
```
## `POST /member-applications/:id/reject`

### Descripción

Este endpoint permite **rechazar** una solicitud de membresía (solicitud de inclusión) previamente creada. Al invocarlo:

1. Se marca la **solicitud principal** como `REJECTED`.
2. Si existe una **solicitud de cónyuge** (`idPosiblyPartner`), también se marca como `REJECTED`.
3. Devuelve el `applicationId` confirmado como rechazado.

Internamente, llama a `rejectMembershipApplication(applicationId)` en la capa de servicio, que ejecuta todo dentro de una transacción.

---

### URL

```
POST /member-requests/:id/reject
```

> Montado en `api.route('/member-requests', memberRequestRouter)` junto al resto de endpoints.

### Headers

| Nombre        | Valor              |
| ------------- | ------------------ |
| Authorization | `Bearer <token>`   |
| Content-Type  | `application/json` |

### Parámetros de ruta

| Parámetro | Tipo     | Descripción                   |
| --------- | -------- | ----------------------------- |
| `id`      | `number` | ID de la solicitud a rechazar |

### Body

*No requiere cuerpo (toda la información está en la URL y el JWT).*

### Respuesta Exitosa (200)

```json
{
  "applicationId": 42
}
```

| Campo           | Tipo     | Descripción                             |
| --------------- | -------- | --------------------------------------- |
| `applicationId` | `number` | ID de la solicitud que se ha rechazado. |

### Posibles Errores

* **400 Bad Request**

  ```json
  { "error": "Application no encontrada" }
  ```

  Cuando no existe ninguna solicitud con el `id` especificado.

* **400 Bad Request**

  ```json
  { "error": "<mensaje de error genérico>" }
  ```

  Cuando ocurre cualquier error dentro de la transacción (p. ej. fallo interno).

---

### Flujo interno resumido

```ts
// Controller
export const reject = async (c: Context) => {
  const id = Number(c.req.param("id"));
  try {
    const res = await membershipApplicationService.rejectMembershipApplication(id);
    return c.json(res);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
};

// Service
export const rejectMembershipApplication = async (applicationId: number) => {
  return await db.transaction(async (tx) => {
    // 1. Leer application
    // 2. markRequestRejected(tx, reqId)
    // 3. markRequestRejected(tx, idPosiblyPartner) if exists
    // 4. return { applicationId }
  });
};
```

---

Este endpoint completa el ciclo de **rechazo** de solicitudes de membresía, dejando todas las filas pertinentes en `requestState = REJECTED`.


Con esta documentación, el frontend sabrá cómo invocar el endpoint de aprobación y qué respuestas esperar.

## GET /membership-applications/exists

> **Descripción**
> Verifica si el usuario autenticado ya tiene alguna solicitud de membresía con inclusiones **no rechazadas** (pendientes o aprobadas).
>
> * Retorna `false` si **no** existe ninguna aplicación, o si **todas** las inclusiones de sus aplicaciones están en estado **REJECTED**.
> * Retorna `true` si hay al menos una inclusión en estado **PENDING** o **APPROVED**.

---

### Headers

```
Authorization: Bearer <token>
```

---

### Respuesta 200 (application/json)

```json
{ "exists": true }
```

o

```json
{ "exists": false }
```

| Campo    | Tipo      | Descripción                                                                 |
| -------- | --------- | --------------------------------------------------------------------------- |
| `exists` | `boolean` | `true` si hay al menos una inclusión no rechazada; `false` de lo contrario. |

---

### Códigos de estado

* **200 OK**: Devolvió correctamente el indicador.
* **401 Unauthorized**: Falta o es inválido el token de autenticación.
* **500 Internal Server Error**: Error inesperado en el servidor.

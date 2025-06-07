import { z } from "zod";


// Esquema base que valida solo tipos de datos
export const baseAccountSchema = z.object({
  id: z.number(),
  email: z.string(),
  username: z.string().optional(),
  password: z.string().optional().nullable(),
  role: z.enum(["ADMIN", "SPORTS", "EVENTS", "MEMBERSHIP", "MEMBER", "GUEST"]),
  isActive: z.boolean(),
  googleId: z.string().optional().nullable(),
  oauthProvider: z.string().optional().nullable(),
});

export type BaseAccount = z.infer<typeof baseAccountSchema>;

export const inputAccountSchema = baseAccountSchema.extend({
  email: z
    .string()
    .min(5, { message: 'El email debe tener al menos 5 caracteres' })
    .max(255, { message: 'El email no puede tener más de 255 caracteres' })
    .email({ message: 'Debe ser un correo válido (ejemplo@dominio.com)' })
    .regex(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/, { message: 'Formato de correo inválido' }),
  
  username: z
    .string()
    .min(3, { message: 'El username debe tener al menos 3 caracteres' })
    .max(255, { message: 'El username no puede tener más de 255 caracteres' })
    .optional(),
  
  password: z
    .string()
    .min(6, { message: "La contraseña debe tener al menos 6 caracteres" })
    .max(255)
    .optional()
    .nullable(),
  
  role: z.enum(["ADMIN", "SPORTS", "EVENTS", "MEMBERSHIP", "MEMBER", "GUEST"]),
  
  isActive: z.boolean().optional(),
  
  googleId: z.string().optional().nullable(),
  
  oauthProvider: z.string().optional().nullable(),
});

// Tipo inferido para el esquema de entrada (con validaciones)
export type InputAccount = z.infer<typeof inputAccountSchema>;

// Esquema para la respuesta que envuelve `baseAccountSchema` en un objeto `account`
export const updateAccountResponseSchema = z.object({
  account: baseAccountSchema // El objeto `account` contiene los detalles de la cuenta
});

export type UpdateAccountResponse = z.infer<typeof updateAccountResponseSchema>;

export const baseUserSchema = z.object({
  lastname: z.string(),
  name: z.string(),
  documentType: z.enum(["DNI", "PASSPORT", "ID_CARD"]).optional().nullable(),
  documentID: z.string().optional(),
  phoneNumber: z.string().optional(),
  birthDate: z.coerce.date().optional(),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
  address: z.string().optional(),
  profilePictureURL: z.string().url().optional(),
  accountID: z.number().int().optional(), // Opcional porque puede ser generado en el backend
});

export const inputUserSchema = baseUserSchema.extend({
  lastname: z.string()
    .min(1, { message: "El apellido es obligatorio" })
    .max(100, { message: "El apellido no puede superar los 100 caracteres" }),

  name: z.string()
    .min(1, { message: "El nombre es obligatorio" })
    .max(100, { message: "El nombre no puede superar los 100 caracteres" }),

  documentType: z.enum(["DNI", "PASSPORT", "ID_CARD"]).optional(),  // Ya está validado en baseUserSchema

  documentID: z.string()
    .min(1, { message: "El número de documento es obligatorio" })
    .max(20, { message: "El número de documento no puede superar los 20 caracteres" })
    .optional(),  // Opcional, pero si se proporciona debe seguir la regla

  phoneNumber: z.string()
    .max(20, { message: "El número de teléfono no puede superar los 20 caracteres" })
    .optional(),

  birthDate: z.coerce.date().optional(),  // Validación más específica si es necesario

  gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),  // Ya está validado en baseUserSchema

  address: z.string().optional(),

  profilePictureURL: z.string().url({ message: "El enlace de la foto de perfil debe ser una URL válida" }).optional(),

  accountID: z.number().int().optional(),  // Ya está validado en baseUserSchema
});



// Esquema para la entrada (creación de cuenta), sin 'id'
export const updateAccountSchema = inputAccountSchema.omit({ id: true });

export type UpdateAccountInput = z.infer<typeof updateAccountSchema>;

// Esquema para la salida (respuesta del servidor), con 'id'
export const accountWithUserSchema = z.object({
  account: baseAccountSchema,  // Usa el esquema base con 'id'
  user: baseUserSchema         // Usa el esquema base con 'id'
});

export type AccountWithUser = z.infer<typeof accountWithUserSchema>;


export const registerSchema = z.object({
  auth: baseAccountSchema.omit({ id: true }),  // Detalles de la cuenta
  user: baseUserSchema,     // Detalles del usuario
});

export type RegisterInput = z.infer<typeof registerSchema>;



export const formAccountSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  username: z.string().optional(),
  password: z.string().optional().nullable(),
  role: z.enum(["ADMIN", "SPORTS", "EVENTS", "MEMBERSHIP", "MEMBER", "GUEST"]),
  isActive: z.boolean(),
  googleId: z.string().optional().nullable(),
  oauthProvider: z.string().optional().nullable(),
  
  lastname: z.string(),
  name: z.string(),
  documentType: z.enum(["DNI", "PASSPORT", "ID_CARD"]).optional().nullable(),
  documentID: z.string().optional(),
  phoneNumber: z.string().optional(),
  birthDate: z.coerce.date().optional(),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
  address: z.string().optional(),
  profilePictureURL: z.string().url().optional(),
  accountID: z.number().int().optional(),
});

// Tipo inferido para el formulario
export type FormAccount = z.infer<typeof formAccountSchema>;
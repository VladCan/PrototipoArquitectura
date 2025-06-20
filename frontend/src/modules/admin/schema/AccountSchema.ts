import { z } from "zod";


// Esquema base que valida solo tipos de datos
export const baseAccountSchema = z.object({
  id: z.number().default(0),
  email: z.string().min(5, { message: 'El email debe tener al menos 5 caracteres' })
    .max(255, { message: 'El email no puede tener más de 255 caracteres' })
    .email({ message: 'Debe ser un correo válido (ejemplo@dominio.com)' })
    .regex(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/, { message: 'Formato de correo inválido' }),
  username: z
    .string()
    //.min(3, { message: 'El username debe tener al menos 3 caracteres' }) //ARIEL:ESTO DEBERÍA SER 3, PERO DEJO EN 1 POR CUENTAS MAL REGISTRADAS ACTUALMENTE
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
  
  googleId: z.string().optional(),
  
  oauthProvider: z.string().optional().nullable(),
});

export type BaseAccount = z.infer<typeof baseAccountSchema>;


export const baseUserSchema = z.object({
  lastname: z.string()
    .min(1, { message: "El apellido es obligatorio" })
    .max(100, { message: "El apellido no puede superar los 100 caracteres" }),

  name: z.string()
    .min(1, { message: "El nombre es obligatorio" })
    .max(100, { message: "El nombre no puede superar los 100 caracteres" }),

  documentType: z.enum(["DNI", "PASSPORT", "ID_CARD"]).optional().nullable(), //ARIEL: NO DEERÍA SER NULLABLE

  documentID: z.string()
    //.min(1, { message: "El número de documento es obligatorio" })
    //.max(20, { message: "El número de documento no puede superar los 20 caracteres" })
    .optional().nullable(),  // ARIEL:ESTO NO ESTAR COMENTADO, PERO HAY MUCHOS USUARIOS MAL REGISTRADOS

  phoneNumber: z.string()
    .max(20, { message: "El número de teléfono no puede superar los 20 caracteres" })
    .optional(),

  birthDate: z.coerce.date().optional(),  // Validación más específica si es necesario

  gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),

  address: z.string().optional(),

    profilePictureURL: z.string()
    .min(1, { message: "Falta subir la foto de perfil" })
    .url({ message: "La foto debe ser un enlace válido (URL)" }).optional(),

  accountID: z.number().int().optional(), 
});

// Esquema para la entrada (creación de cuenta), sin 'id'
export const updateAccountSchema = z.object({
  auth: baseAccountSchema//.omit({ id: true })
    .transform((data) => {
      // Si googleId es una cadena vacía, lo eliminamos del objeto
      if (data.googleId === "") {
        // Usamos desestructuración para eliminar googleId sin afectar el resto de los datos
        const { googleId, ...rest } = data;
        return rest; // Regresamos el objeto sin googleId
      }
      return data; // Si no es vacío, regresamos los datos tal cual
    })
});


export type UpdateAccountInput = z.infer<typeof updateAccountSchema>;

// Esquema para la salida (respuesta del servidor), con 'id'
export const accountWithUserSchema = z.object({
  account: baseAccountSchema,  // Usa el esquema base con 'id'
  user: baseUserSchema         // Usa el esquema base con 'id'
});

export type AccountWithUser = z.infer<typeof accountWithUserSchema>;


export const registerAccountSchema = z.object({
  auth: baseAccountSchema.extend({
    password: z.string()
      .min(6, { message: "La contraseña debe tener al menos 6 caracteres" })
      .max(255),
  }).omit({ id: true }), 
  user: baseUserSchema.omit({ accountID: true }),     // Detalles del usuario
});

export type RegisterAccountInput = z.infer<typeof registerAccountSchema>;


export const defaultAccountWithUser: AccountWithUser = {
  account:{
    id: 0,
    username: "",
    email: "",
    googleId: "",
    isActive: true,
    oauthProvider: "",
    password: "",
    role: "GUEST",
  },
  user:{
    accountID: 0,
    address:"",
    birthDate:null,
    documentID:"",
    documentType:"DNI",
    gender:null,
    lastname:"",
    name:"",
    phoneNumber:"",
    profilePictureURL:""
  }
}
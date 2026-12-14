import { z } from 'zod';

/** Tipus d'esdeveniment disponibles al formulari de reserva. */
export const TIPUS_EVENT = [
  'Casament',
  'Festa major',
  'Esdeveniment d’empresa',
  'Festa privada',
  'Altres',
] as const;

/**
 * Esquema de validació de la reserva, compartit entre el client
 * (ReservaForm) i el servidor (API /api/reserves).
 */
export const reservaSchema = z.object({
  nom: z
    .string({ required_error: 'Indica’ns el teu nom' })
    .trim()
    .min(2, 'Indica’ns el teu nom i cognoms'),
  telefon: z
    .string({ required_error: 'Necessitem un telèfon de contacte' })
    .trim()
    .min(6, 'Introdueix un telèfon vàlid'),
  email: z
    .string({ required_error: 'Necessitem un correu de contacte' })
    .trim()
    .email('Introdueix un correu electrònic vàlid'),
  tipusEvent: z.enum(TIPUS_EVENT, {
    errorMap: () => ({ message: 'Tria un tipus d’esdeveniment' }),
  }),
  dataEvent: z
    .string({ required_error: 'Indica la data de l’esdeveniment' })
    .min(1, 'Indica la data de l’esdeveniment'),
  ubicacio: z
    .string({ required_error: 'Indica la ubicació' })
    .trim()
    .min(2, 'Indica la ubicació de l’esdeveniment'),
  assistents: z
    .union([z.coerce.number().int().positive(), z.literal('')])
    .optional()
    .transform((v) => (v === '' || v === undefined ? undefined : Number(v))),
  missatge: z.string().trim().max(2000).optional().or(z.literal('')),
  artistaId: z.string().optional().or(z.literal('')),
  servei: z.string().optional().or(z.literal('')),
});

export type ReservaInput = z.infer<typeof reservaSchema>;

/**
 * Esquema de validació del formulari de contacte, compartit entre el client
 * (ContacteForm) i el servidor (API /api/contacte).
 */
export const contacteSchema = z.object({
  nom: z
    .string({ required_error: 'Indica’ns el teu nom' })
    .trim()
    .min(2, 'Indica’ns el teu nom'),
  email: z
    .string({ required_error: 'Necessitem un correu de contacte' })
    .trim()
    .email('Introdueix un correu electrònic vàlid'),
  telefon: z.string().trim().optional().or(z.literal('')),
  assumpte: z.string().trim().optional().or(z.literal('')),
  missatge: z
    .string({ required_error: 'Escriu-nos un missatge' })
    .trim()
    .min(10, 'Explica’ns una mica més (mínim 10 caràcters)')
    .max(3000),
});

export type ContacteInput = z.infer<typeof contacteSchema>;

/** Validació de la sol·licitud de trucada ("Et truquem ara"). */
export const trucaSchema = z.object({
  telefon: z
    .string({ required_error: 'Necessitem un telèfon' })
    .trim()
    .min(6, 'Introdueix un telèfon vàlid')
    .max(30),
  nom: z.string().trim().max(120).optional().or(z.literal('')),
});

export type TrucaInput = z.infer<typeof trucaSchema>;

/** Estats possibles d'una reserva (coincideix amb l'enum EstatReserva de Prisma). */
export const ESTAT_RESERVA = [
  'NOVA',
  'EN_REVISIO',
  'PRESSUPOST_ENVIAT',
  'CONFIRMADA',
  'CANCELLADA',
] as const;

export type EstatReservaValue = (typeof ESTAT_RESERVA)[number];

export const ESTAT_LABELS: Record<EstatReservaValue, string> = {
  NOVA: 'Nova',
  EN_REVISIO: 'En revisió',
  PRESSUPOST_ENVIAT: 'Pressupost enviat',
  CONFIRMADA: 'Confirmada',
  CANCELLADA: 'Cancel·lada',
};

/** Validació del canvi d'estat (API PATCH). */
export const estatUpdateSchema = z.object({
  estat: z.enum(ESTAT_RESERVA, {
    errorMap: () => ({ message: 'Estat no vàlid' }),
  }),
});

/** Validació d'un artista (creació i edició), compartida client/servidor. */
export const artistaSchema = z.object({
  nom: z
    .string({ required_error: 'El nom és obligatori' })
    .trim()
    .min(2, 'El nom és obligatori'),
  slug: z
    .string({ required_error: 'El slug és obligatori' })
    .trim()
    .min(2, 'El slug és obligatori')
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      'El slug només pot tenir minúscules, números i guions',
    ),
  categoria: z
    .string({ required_error: 'La categoria és obligatòria' })
    .trim()
    .min(2, 'La categoria és obligatòria'),
  descripcio: z
    .string({ required_error: 'La descripció és obligatòria' })
    .trim()
    .min(10, 'Afegeix una descripció (mínim 10 caràcters)'),
  riderTecnic: z.string().trim().max(4000).optional().or(z.literal('')),
  fotos: z.array(z.string().url('URL de foto no vàlida')).default([]),
  videos: z.array(z.string().url('URL de vídeo no vàlida')).default([]),
  destacat: z.boolean().default(false),
  actiu: z.boolean().default(true),
  // Visibilitat per web: 360events.cat i 360wedding.cat
  mostrarEvents: z.boolean().default(true),
  mostrarWedding: z.boolean().default(false),
});

export type ArtistaInput = z.infer<typeof artistaSchema>;

/** Validació d'un equip de lloguer (creació i edició). */
export const CATEGORIES_EQUIP = [
  'So',
  'DJ',
  'Il·luminació',
  'Estructures',
  'Efectes especials',
  'Accessoris',
] as const;

export const equipSchema = z.object({
  nom: z
    .string({ required_error: 'El nom és obligatori' })
    .trim()
    .min(2, 'El nom és obligatori'),
  categoria: z.enum(CATEGORIES_EQUIP, {
    errorMap: () => ({ message: 'Tria una categoria' }),
  }),
  descripcio: z.string().trim().max(2000).optional().or(z.literal('')),
  fotos: z.array(z.string().url('URL de foto no vàlida')).default([]),
  destacat: z.boolean().default(false),
  actiu: z.boolean().default(true),
  ordre: z.coerce.number().int().min(0).default(0),
});

export type EquipInput = z.infer<typeof equipSchema>;

/** Validació de l'accés (compte) d'un artista. */
export const accesSchema = z.object({
  email: z
    .string({ required_error: 'El correu és obligatori' })
    .trim()
    .email('Introdueix un correu vàlid'),
  password: z
    .string({ required_error: 'La contrasenya és obligatòria' })
    .min(8, 'La contrasenya ha de tenir com a mínim 8 caràcters'),
});

/** Validació d'un dia de disponibilitat (bloqueig). */
export const disponibilitatSchema = z.object({
  artistaId: z.string().min(1),
  data: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data no vàlida (YYYY-MM-DD)'),
  nota: z.string().trim().max(200).optional().or(z.literal('')),
});

/** Validació d'un pressupost (creació i edició). */
export const pressupostSchema = z.object({
  clientNom: z.string().trim().min(2, 'El nom del client és obligatori'),
  clientEmail: z.string().trim().email('Correu del client no vàlid'),
  clientTelefon: z.string().trim().max(30).optional().or(z.literal('')),
  tipusEvent: z.string().trim().max(120).optional().or(z.literal('')),
  dataEvent: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Indica la data de l’esdeveniment'),
  horaInici: z.string().trim().max(10).optional().or(z.literal('')),
  ubicacio: z.string().trim().max(200).optional().or(z.literal('')),
  concepte: z.string().trim().min(5, 'Descriu la proposta (concepte)'),
  condicions: z.string().trim().max(5000).optional().or(z.literal('')),
  importEuros: z.coerce
    .number({ invalid_type_error: 'Import no vàlid' })
    .min(0, 'Import no vàlid'),
  artistaId: z.string().optional().or(z.literal('')),
  reservaId: z.string().optional().or(z.literal('')),
});

export type PressupostInput = z.infer<typeof pressupostSchema>;

/** Validació de la firma del client (contracte). */
export const signaturaSchema = z.object({
  nom: z.string().trim().min(2, 'Escriu el teu nom complet'),
  dni: z
    .string({ required_error: 'El DNI/NIF és obligatori' })
    .trim()
    .min(6, 'Introdueix un DNI/NIF vàlid')
    .max(30),
  accepta: z.literal(true, {
    errorMap: () => ({ message: 'Has d’acceptar les condicions per signar' }),
  }),
});

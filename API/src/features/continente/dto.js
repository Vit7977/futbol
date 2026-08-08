import z, { coerce, number } from "zod";

export const idSchema = z.object({
    id: coerce.number().int().positive({ message: "ID inválido!" })
})
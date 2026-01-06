import { z } from "zod";

export const briefFormSchema = z.object({
  clientName: z.string().min(1, "Nombre del Cliente es requerido"),
  consecutive: z.string().min(1, "Consecutivo Interno es requerido"),
  projectName: z.string().min(1, "Nombre de la Pieza es requerido"),
  deadline: z.string().min(1, "Fecha Límite es requerida"),
  format: z.string(),
  goal: z.string(),
  headline: z.string().optional(),
  bodyText: z.string().optional(),
  cta: z.string().optional(),
  references: z.string().optional(),
  otherFormat: z.string().optional(),
}).refine(data => {
    if (data.format === 'Otro') {
        return !!data.otherFormat && data.otherFormat.length > 0;
    }
    return true;
}, {
    message: 'Especifique el formato cuando se selecciona "Otro".',
    path: ['otherFormat'],
});

export type BriefFormValues = z.infer<typeof briefFormSchema>;


"use server";

import {
  categorizeBriefWithAI,
  type CategorizeBriefInput,
} from "@/ai/flows/categorize-brief-with-ai";
import type { BriefFormValues } from "./schemas";

export async function processBriefAction(values: BriefFormValues) {
  try {
    const aiInput: CategorizeBriefInput = {
      clientName: values.clientName,
      consecutive: values.consecutive,
      projectName: values.projectName,
      deadline: values.deadline,
      format: values.format,
      goal: values.goal,
      headline: values.headline || "",
      bodyText: values.bodyText || "",
      cta: values.cta || "",
      references: values.references || "",
    };

    const aiResult = await categorizeBriefWithAI(aiInput);

    const briefText = `SOLICITUD FORMAL [CONSECUTIVO: ${values.consecutive}]
------------------------------------------------------------
CLIENTE: ${values.clientName.toUpperCase()}
PROYECTO: ${values.projectName.toUpperCase()}
FECHA LÍMITE: ${values.deadline}
OBJETIVO: ${values.goal}

1. ESPECIFICACIONES TÉCNICAS
   - Formato Requerido: ${values.format}
   - Identidad Visual: Lineamientos corporativos del cliente

2. CONTENIDO ESTRUCTURADO
   - Título/Titular: ${values.headline || "N/A"}
   - Cuerpo Informativo: ${values.bodyText || "N/A"}
   - Call To Action (CTA): ${values.cta || "N/A"}

3. NOTAS ADICIONALES
   - Referencias: ${values.references || "N/A"}

4. ACUERDOS DE SERVICIO
   - Revisiones: 2 tandas incluidas.
   - Canal oficial: Correo electrónico.
------------------------------------------------------------
Generado via Creative Asset Protocol.`;

    return {
      success: true,
      data: {
        briefText: briefText.trim(),
        tags: aiResult.tags,
        sector: aiResult.sector,
      },
    };
  } catch (error) {
    console.error("Error processing brief:", error);
    return {
      success: false,
      error: "Fallo al procesar el brief. Por favor, intente de nuevo.",
    };
  }
}

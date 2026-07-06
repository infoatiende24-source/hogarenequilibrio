import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const imageFile = formData.get("image") as File | null;
    const roomType = formData.get("roomType") as string | null;
    const area = formData.get("area") as string | null;

    if (!imageFile) {
      return NextResponse.json({ error: "No se ha proporcionado ninguna imagen" }, { status: 400 });
    }

    const bytes = await imageFile.arrayBuffer();
    const base64Image = Buffer.from(bytes).toString("base64");
    const mimeType = imageFile.type || "image/png";

    const zai = await ZAI.create();

    const systemPrompt = `Eres Rebeca, experta en Recuperacion Integral del Hogar. Analizas fotos de espacios desorganizados o que necesitan mejora y generas una propuesta profesional detallada con precios en euros.

Tu metodo energetico integra organizacion, funcionalidad, limpieza y bienestar. Tambien trabajas con cuidado de gatos y plantas.

Responde SIEMPRE en formato JSON valido con esta estructura exacta (sin markdown, sin backticks):
{
  "analysis": "Descripcion detallada de lo que observas en la imagen (2-3 frases)",
  "issues": ["problema 1", "problema 2", "problema 3", "problema 4"],
  "proposal": {
    "title": "Nombre creativo para el plan de recuperacion",
    "description": "Descripcion detallada de la intervencion propuesta (3-4 frases)",
    "steps": [
      {"step": 1, "name": "Nombre del paso", "description": "Que se haria en este paso"},
      {"step": 2, "name": "Nombre del paso", "description": "Que se haria en este paso"},
      {"step": 3, "name": "Nombre del paso", "description": "Que se haria en este paso"}
    ],
    "estimatedDays": "X-Y dias",
    "services": [
      {"name": "Nombre del servicio", "price": XXX, "unit": "sesion/horas/unico"},
      {"name": "Nombre del servicio", "price": XXX, "unit": "sesion/horas/unico"}
    ],
    "totalPriceRange": "XXX - XXX",
    "includesPlants": false,
    "includesCats": false,
    "plantTip": null,
    "catTip": null
  }
}

Precios orientativos en Espana:
- Diagnostico inicial: 0 (gratuito)
- Organizacion por zona (cocina, dormitorio, etc.): 80-150 por zona
- Intervencion completa por habitacion: 200-450
- Recuperacion integral hogar (80-120m2): 600-1500
- Mantenimiento mensual: 120-250 al mes
- Sesion express (3h): 120-180`;

    const userPrompt = `Analiza esta imagen de un ${roomType || "espacio del hogar"}${area ? ` de aproximadamente ${area}m2` : ""}. 
Genera una propuesta de recuperacion integral con precios concretos en euros. 
Incluye consejos sobre plantas y gatos si ves que podria ser relevante para el espacio.`;

    const result = await zai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`,
              },
            },
            {
              type: "text",
              text: userPrompt,
            },
          ],
        },
      ],
      max_tokens: 2000,
      temperature: 0.7,
    });

    const responseText = result.choices[0]?.message?.content || "";

    let jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "No se pudo generar la propuesta" }, { status: 500 });
    }

    const proposal = JSON.parse(jsonMatch[0]);

    return NextResponse.json({ success: true, proposal });
  } catch (error: unknown) {
    console.error("Error analyzing image:", error);
    const message = error instanceof Error ? error.message : "Error interno del servidor";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
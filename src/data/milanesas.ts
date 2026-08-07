export type MilanesaId = "pollo" | "carne" | "soja";

export type Milanesa = {
  id: MilanesaId;
  label: string;
  emoji: string;
  /** Bajada corta que aparece en la tarjeta. */
  tagline: string;
  /** Mensaje medio picante que se muestra después de votar. */
  verdict: string;
  isVeggie: boolean;
};

export const MILANESAS: readonly Milanesa[] = [
  {
    id: "pollo",
    label: "Milanesa de pollo",
    emoji: "🐔",
    tagline: "La diplomática. Nunca ofende a nadie, tampoco enamora.",
    verdict: "Elegiste la opción segura.",
    isVeggie: false,
  },
  {
    id: "carne",
    label: "Milanesa de carne",
    emoji: "🥩",
    tagline: "La titular indiscutida. Nació para ir a napolitana.",
    verdict: "Respuesta correcta según tu abuela, la RAE y el sentido común.",
    isVeggie: false,
  },
  {
    id: "soja",
    label: "Milanesa de soja",
    emoji: "🌱",
    tagline: "La incomprendida hasta por la RAE. Sostenible, ligera, valiente.",
    verdict:
      "Votaste con el corazón y con el planeta. Igual alguien en la mesa va a decir algo.",
    isVeggie: true,
  },
] as const;

export const findMilanesa = (id: MilanesaId): Milanesa => {
  const milanesa = MILANESAS.find((candidate) => candidate.id === id);
  if (!milanesa) {
    throw new Error(`Milanesa desconocida: ${id}`);
  }
  return milanesa;
};

/**
 * Acepción 3 de la entrada «milanés, milanesa» del Diccionario de la lengua
 * española (RAE-ASALE). Textual, y sí: son cinco palabras para describir
 * el plato más importante del Río de la Plata.
 * https://dle.rae.es/milanés
 */
export const RAE_ENTRY = {
  headword: "milanés, milanesa",
  etymology: "Del it. milanese.",
  sense: {
    number: "3.",
    grammar: "f.",
    definition: "Filete de carne empanado.",
  },
  source: "Diccionario de la lengua española, RAE-ASALE",
  url: "https://dle.rae.es/milan%C3%A9s",
} as const;

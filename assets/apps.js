// ============================================================
//  Manifesto das simulações.
//  Para adicionar uma nova simulação:
//   1. Crie a pasta apps/<slug>/index.html (use o _modelo como base)
//   2. Adicione um objeto abaixo. Pronto — a home mostra o cartão.
// ============================================================
window.SIMULACOES = [
  {
    slug: "algarismos",
    titulo: "Algarismos Significativos & Notação Científica",
    descricao: "Construa números com sliders de mantissa e expoente. Modos Explorar, Treinar e Construir.",
    emoji: "🔢",
    tags: ["medição", "notação científica"],
  },
  {
    slug: "conversao",
    titulo: "Conversão de Unidades",
    descricao: "Análise dimensional passo a passo: encadeie fatores de conversão até a unidade alvo.",
    emoji: "📏",
    tags: ["unidades", "análise dimensional"],
  },
  {
    slug: "diluicao",
    titulo: "Diluição e Concentração",
    descricao: "Molaridade e ppm com a relação C₁V₁ = C₂V₂. Útil para análise de água.",
    emoji: "💧",
    tags: ["soluções", "molaridade", "ppm"],
  },
  {
    slug: "ph",
    titulo: "pH, pOH e Escala Logarítmica",
    descricao: "Veja como [H⁺] vira pH. Slider logarítmico mostra ácido, neutro e básico.",
    emoji: "🧪",
    tags: ["ácido-base", "logaritmo"],
  },
  {
    slug: "balanceamento",
    titulo: "Balanceamento de Equações",
    descricao: "Ajuste coeficientes e veja os átomos de cada lado se igualarem em tempo real.",
    emoji: "⚖️",
    tags: ["estequiometria", "reações"],
  },
];

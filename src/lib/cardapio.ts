import { Beef, Coffee, CupSoda, Moon, Salad, Soup, Sun, Utensils } from "lucide-react";

export const PEDIDO_WHATS_URL = "https://wa.me/5587996667383";
export const PEDIDO_TELEFONE = "(87) 99666-7383";

export const precos = {
  cafe: "R$ 15,00",
  almoco: "R$ 20,00",
  janta: "R$ 20,00",
  marmitaAPartirDe: "R$ 12,00",
} as const;

export const categorias = [
  { id: "cafe", label: "Café da Manhã" },
  { id: "lanches", label: "Lanches" },
  { id: "almoco", label: "Almoço" },
  { id: "marmitas", label: "Marmitas" },
  { id: "janta", label: "Janta" },
] as const;

export const destaquesPreco = [
  { id: "cafe", rotulo: "Café", valor: precos.cafe, icone: Coffee },
  { id: "almoco", rotulo: "Almoço", valor: precos.almoco, icone: Sun },
  { id: "janta", rotulo: "Janta", valor: precos.janta, icone: Moon },
] as const;

export const cafeDaManha = ["Macaxeira", "Batata-doce", "Cuscuz", "Lanches em geral"] as const;

export const lanches = [
  "Pastel",
  "Coxinha",
  "Enroladinho",
  "Cachorro-quente",
  "Outros lanches",
] as const;

export const almocoGrupos = [
  {
    titulo: "Acompanhamentos",
    icone: Salad,
    itens: ["Arroz", "Macarrão", "Feijão tropeiro", "Feijão carioca", "Feijão preto"],
  },
  {
    titulo: "Massas e Pratos Especiais",
    icone: Utensils,
    itens: [
      "Lasanha de frango",
      "Lasanha de boi",
      "Parmegiana de frango",
      "Parmegiana de boi",
      "Parmegiana de peixe",
      "Panqueca de frango",
      "Panqueca de boi",
    ],
  },
  {
    titulo: "Carnes e Pratos Tradicionais",
    icone: Beef,
    itens: [
      "Rabada",
      "Mocotó",
      "Frango guisado",
      "Boi guisado",
      "Boi assado",
      "Filé de frango na chapa",
    ],
  },
  {
    titulo: "Bebidas e Sobremesas",
    icone: CupSoda,
    itens: ["Suco", "Refrigerante", "Doce de leite", "Pudim"],
  },
] as const;

export const marmitaIcone = Soup;

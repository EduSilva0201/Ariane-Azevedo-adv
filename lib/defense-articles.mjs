import bankFraudArticle from "./golpe-bancario.json" with { type: "json" };

export const defenseArticles = [
  bankFraudArticle,
  {
    id: "calculo-de-pena",
    fictional: true,
    title: "Revisão do cálculo na execução penal",
    summary: "A conferência dos registros identifica um período que havia ficado fora do cálculo da pena.",
    paragraphs: [
      "Neste cenário fictício, ao comparar a guia de execução com os registros de custódia, a defesa identificou um período de prisão que ainda não havia sido computado. O pedido de revisão foi acompanhado de documentos com as datas correspondentes.",
      "O juízo determinou a atualização do cálculo. Com o novo registro, a defesa pôde verificar as datas previstas para a análise dos próximos pedidos na execução.",
    ],
  },
  {
    id: "defesa-na-justica-militar",
    fictional: true,
    title: "Absolvição em processo na Justiça Militar",
    summary: "Registros de serviço e depoimentos ajudam a esclarecer a sequência dos fatos discutidos no processo.",
    paragraphs: [
      "Neste cenário fictício, a defesa comparou a escala de serviço e os registros de comunicação com os horários mencionados nos depoimentos. O conjunto indicou divergências sobre a participação do militar no fato investigado.",
      "Ao analisar as provas produzidas no processo, o juízo absolveu o militar por entender que elas eram insuficientes para sustentar a acusação.",
    ],
  },
];

export const fictionNotice = "Exemplo fictício. O texto não descreve um caso ou resultado real da Dra. Ariane Pastana.";

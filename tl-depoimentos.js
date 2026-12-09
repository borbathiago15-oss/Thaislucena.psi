/* ============================================================
   Depoimentos — Thaís Lucena
   ------------------------------------------------------------
   COMO USAR

   1) Enquanto não houver depoimentos reais:
      deixe TL_DEPOIMENTOS vazio e TL_DEPOIMENTOS_DEMO = true.
      A seção aparece no site com os textos de exemplo abaixo,
      já no layout final, marcada discretamente como exemplo.

   2) Quando receber depoimentos reais e autorizados:
      preencha TL_DEPOIMENTOS e mude TL_DEPOIMENTOS_DEMO para false.
      A seção passa a exibir os reais e a marcação some sozinha.

   ------------------------------------------------------------
   ANTES DE PUBLICAR DEPOIMENTOS REAIS

   - Tenha autorização por escrito da pessoa atendida.
   - A seção não exibe nomes: publique apenas o texto, sem
     qualquer dado que permita identificar a pessoa atendida.
   - Não publique depoimento que prometa cura, garanta resultado
     ou compare a Thaís com outros profissionais — o Código de
     Ética Profissional do Psicólogo (Resolução CFP nº 010/2005,
     Art. 20, alíneas "e" e "h") veda previsão taxativa de
     resultados e divulgação sensacionalista.
   ============================================================ */

window.TL_DEPOIMENTOS_DEMO = true;

/* Depoimentos REAIS (vazio até você recebê-los) */
window.TL_DEPOIMENTOS = [
  // { texto: 'Depoimento real, na íntegra e autorizado por escrito.' },
];

/* Textos de exemplo — apenas para visualizar o layout.
   Não são de pessoas reais; por isso a seção não exibe nomes. */
window.TL_DEPOIMENTOS_EXEMPLO = [
  { texto: 'Encontrei um espaço onde pude falar sem medo de julgamentos. Me senti acolhida desde a primeira conversa.' },
  { texto: 'A escuta vem junto com direcionamento. Saio das sessões compreendendo melhor o que sinto e o que posso fazer com isso.' },
  { texto: 'O atendimento online foi mais simples do que eu imaginava — e a presença é real, mesmo à distância.' }
];

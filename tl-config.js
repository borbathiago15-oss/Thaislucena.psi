/* ============================================================
   Configuração central — Thaís Lucena | Psicóloga Clínica
   Altere apenas este arquivo para trocar contato/identidade.
   ============================================================ */
window.TL_CONFIG = {
  nome:       "Thaís Lucena",
  titulo:     "Psicóloga Clínica",
  crp:        "CRP 02/34594",
  cidade:     "Recife — PE",
  atendimento:"Atendimento psicológico online e presencial",
  publico:    "Psicoterapia para adolescentes a partir de 12 anos e adultos",

  telefone:      "(81) 97310-9119",
  telefoneLink:  "+5581973109119",
  whatsapp:      "5581973109119",
  email:         "thaislucena.psi@gmail.com",
  instagram:     "thaislucena.psi",

  horario:    "Segunda a sexta, das 7h às 20h",

  waLink: function (msg) {
    return "https://wa.me/" + this.whatsapp + "?text=" +
      encodeURIComponent(msg || "Olá, Thaís. Gostaria de saber mais sobre o atendimento psicológico.");
  },
  abrirWhats: function (msg) {
    window.open(this.waLink(msg), "_blank", "noopener");
  }
};

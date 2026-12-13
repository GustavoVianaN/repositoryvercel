export const address = "Rua Marechal Deodoro, 760, Centro, Curitiba – PR";
export const phone = "(41) 99573-1633";
export const number = "55" + phone.replace(/\D/g, "");
export function whatsapp(message = "Olá! Gostaria de agendar uma consulta.") {
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
}
export const areas = [
  [
    "briefcase",
    "Direito Trabalhista",
    "Contratos de trabalho, rescisões e conflitos entre empregados e empresas.",
    "trabalh|demiss|rescis|salario",
  ],
  [
    "people",
    "Direito de Família",
    "Divórcio, guarda, pensão alimentícia e acordos familiares.",
    "familia|divorcio|guarda|pensao",
  ],
  [
    "buildings",
    "Direito Empresarial",
    "Assessoria para empresas, contratos comerciais e relações entre sócios.",
    "empres|socio",
  ],
  [
    "bank",
    "Direito Civil",
    "Contratos, cobranças e responsabilidade por danos.",
    "civil|cobranca|contrato",
  ],
  [
    "shield-check",
    "Proteção de Dados",
    "Consultoria sobre a LGPD e práticas de tratamento de dados pessoais.",
    "lgpd|dados|privacidade",
  ],
  [
    "house",
    "Direito Imobiliário",
    "Compra e venda de imóveis, locação e revisão de contratos.",
    "imove|imobil|aluguel|locacao",
  ],
  [
    "cart",
    "Direito do Consumidor",
    "Questões com produtos, serviços e cobranças indevidas.",
    "consum|produto",
  ],
  [
    "hourglass-split",
    "Direito Previdenciário",
    "Orientação sobre aposentadorias e benefícios do INSS.",
    "previd|inss|aposent",
  ],
];

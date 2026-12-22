export const site = {
  name: "Fernanda Alferes",
  profession: "Nutricionista",
  title: "Fernanda Alferes | Nutricionista em Florianópolis",
  // TODO: confirmar o WhatsApp de agendamento com a Fernanda. O link público da
  // bio do Instagram é um agregador (bio.site) e o número não estava exposto
  // nas fontes públicas consultadas; não inventar número. Ao confirmar,
  // preencha `phone` (formato internacional, só dígitos) e `displayPhone`.
  phone: "",
  displayPhone: "Link de contato da bio",
  contactUrl: "http://bio.site/FernandaAlferesNutri",
  instagram: "https://www.instagram.com/nutrifernandaalferes/",
  instagramHandle: "@nutrifernandaalferes",
  description:
    "Fernanda Alferes, nutricionista clínica funcional em Florianópolis/SC, com foco em emagrecimento, grupos de emagrecimento e reeducação alimentar. Agendamento pelo link de contato.",
};

export function whatsappLink(
  message = "Olá, Fernanda! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}

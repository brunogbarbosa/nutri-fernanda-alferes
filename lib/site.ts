export const site = {
  name: "Fernanda Alferes",
  profession: "Nutricionista",
  title: "Fernanda Alferes | Nutricionista em Florianópolis",
  phone: "5511976611024",
  displayPhone: "+55 (11) 97661-1024",
  instagram: "https://www.instagram.com/nutrifernandaalferes/",
  instagramHandle: "@nutrifernandaalferes",
  description:
    "Fernanda Alferes, nutricionista clínica funcional em Florianópolis/SC, com foco em emagrecimento, grupos de emagrecimento e reeducação alimentar. Agendamento pelo WhatsApp.",
};

export function whatsappLink(
  message = "Olá, Fernanda! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}

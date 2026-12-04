
export function whatsappLink(message = "Olá! Gostaria de informações sobre atendimento jurídico.") {
  return "https://wa.me/5521992861940?text=" + encodeURIComponent(message);
}

export const WHATSAPP_NUMBER = "5491134401599";

export function buildWhatsappLink(message) {
  const text = encodeURIComponent(
    message || "¡Hola PowerFit! Quiero sumarme al gimnasio."
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

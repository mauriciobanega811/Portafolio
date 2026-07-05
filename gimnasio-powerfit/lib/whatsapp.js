export const WHATSAPP_NUMBER = "5492610000000";

export function buildWhatsappLink(message) {
  const text = encodeURIComponent(
    message || "¡Hola PowerFit! Quiero sumarme al gimnasio."
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

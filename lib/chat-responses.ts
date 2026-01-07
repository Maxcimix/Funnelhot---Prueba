export const simulatedResponses = [
  "Entendido, ¿en qué más puedo ayudarte?",
  "Esa es una excelente pregunta. Déjame explicarte...",
  "Claro, con gusto te ayudo con eso.",
  "¿Podrías darme más detalles sobre tu consulta?",
  "Perfecto, he registrado esa información.",
  "Comprendo tu situación. Vamos a resolverlo juntos.",
  "Excelente punto. Permíteme darte más contexto.",
  "¿Hay algo más en lo que pueda asistirte?",
  "Me alegra poder ayudarte con esto.",
  "Esa información es muy útil, gracias por compartirla.",
]

export const getRandomResponse = (): string => {
  return simulatedResponses[Math.floor(Math.random() * simulatedResponses.length)]
}

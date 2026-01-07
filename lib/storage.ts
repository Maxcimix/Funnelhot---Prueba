import type { Assistant } from "./types"

const STORAGE_KEY = "funnelhot_assistants"
const TRAINING_KEY_PREFIX = "funnelhot_training_"
const CHAT_KEY_PREFIX = "funnelhot_chat_"

// Assistants CRUD
export const getAssistants = (): Assistant[] => {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export const getAssistant = (id: string): Assistant | null => {
  const assistants = getAssistants()
  return assistants.find((a) => a.id === id) || null
}

export const saveAssistant = (assistant: Assistant): void => {
  const assistants = getAssistants()
  const index = assistants.findIndex((a) => a.id === assistant.id)

  if (index >= 0) {
    assistants[index] = assistant
  } else {
    assistants.push(assistant)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(assistants))
}

export const deleteAssistant = (id: string): void => {
  const assistants = getAssistants()
  const filtered = assistants.filter((a) => a.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))

  localStorage.removeItem(`${TRAINING_KEY_PREFIX}${id}`)
  localStorage.removeItem(`${CHAT_KEY_PREFIX}${id}`)
}

export const getTrainingData = (assistantId: string): string => {
  if (typeof window === "undefined") return ""
  return localStorage.getItem(`${TRAINING_KEY_PREFIX}${assistantId}`) || ""
}

export const saveTrainingData = (assistantId: string, data: string): void => {
  localStorage.setItem(`${TRAINING_KEY_PREFIX}${assistantId}`, data)
}


export const getChatHistory = (assistantId: string): any[] => {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(`${CHAT_KEY_PREFIX}${assistantId}`)
  return data ? JSON.parse(data) : []
}

export const saveChatHistory = (assistantId: string, messages: any[]): void => {
  localStorage.setItem(`${CHAT_KEY_PREFIX}${assistantId}`, JSON.stringify(messages))
}

export const clearChatHistory = (assistantId: string): void => {
  localStorage.removeItem(`${CHAT_KEY_PREFIX}${assistantId}`)
}

export const initializeSampleData = (): void => {
  const existing = getAssistants()
  if (existing.length > 0) return

  const sampleAssistants: Assistant[] = [
    {
      id: "1",
      name: "Asistente de Ventas",
      language: "Español",
      tone: "Profesional",
      responseLength: {
        short: 30,
        medium: 50,
        long: 20,
      },
      audioEnabled: true,
      rules:
        "Eres un asistente especializado en ventas. Siempre sé cordial y enfócate en identificar necesidades del cliente antes de ofrecer productos.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "2",
      name: "Soporte Técnico",
      language: "Inglés",
      tone: "Amigable",
      responseLength: {
        short: 20,
        medium: 30,
        long: 50,
      },
      audioEnabled: false,
      rules:
        "Ayudas a resolver problemas técnicos de manera clara y paso a paso. Siempre confirma que el usuario haya entendido antes de continuar.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]

  localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleAssistants))
}

"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import type { Assistant, ChatMessage } from "@/lib/types"
import {
  getAssistant,
  getTrainingData,
  saveTrainingData,
  getChatHistory,
  saveChatHistory,
  clearChatHistory,
} from "@/lib/storage"
import { getRandomResponse } from "@/lib/chat-responses"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Save, Send, RotateCcw, Bot, User, Loader2, Volume2, VolumeX } from "lucide-react"
import Link from "next/link"

export default function TrainingPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [assistant, setAssistant] = useState<Assistant | null>(null)
  const [trainingData, setTrainingData] = useState("")
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [userMessage, setUserMessage] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (params.id) {
      const id = params.id as string
      const data = getAssistant(id)

      if (!data) {
        router.push("/")
        return
      }

      setAssistant(data)
      setTrainingData(getTrainingData(id))
      setChatMessages(getChatHistory(id))
    }
  }, [params.id, router])

  const handleSaveTraining = () => {
    if (assistant) {
      saveTrainingData(assistant.id, trainingData)
      toast({
        title: "Entrenamiento guardado",
        description: "Los datos de entrenamiento se han guardado exitosamente.",
      })
    }
  }

  const handleSendMessage = async () => {
    if (!userMessage.trim() || !assistant) return

    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: userMessage,
      timestamp: new Date().toISOString(),
    }

    const updatedMessages = [...chatMessages, newUserMessage]
    setChatMessages(updatedMessages)
    setUserMessage("")
    setIsSending(true)

    // Simulate AI response with delay
    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getRandomResponse(),
        timestamp: new Date().toISOString(),
      }

      const finalMessages = [...updatedMessages, assistantMessage]
      setChatMessages(finalMessages)
      saveChatHistory(assistant.id, finalMessages)
      setIsSending(false)
    }, 1500)
  }

  const handleResetChat = () => {
    if (assistant) {
      setChatMessages([])
      clearChatHistory(assistant.id)
      toast({
        title: "Conversación reiniciada",
        description: "El historial del chat ha sido limpiado.",
      })
    }
  }

  if (!mounted || !assistant) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-0">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver
            </Button>
          </Link>
        </div>
        <Card className="mb-5 border border-border rounded-lg shadow-none">
          <CardContent className="px-6">
            <h2 className="text-xl font-semibold mb-1">
              {assistant.name}
            </h2>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted-foreground">
              <span>
                <strong className="font-medium text-foreground">Idioma:</strong>{" "}
                {assistant.language}
              </span>
              <span>
                <strong className="font-medium text-foreground">Tono:</strong>{" "}
                {assistant.tone}
              </span>

              <span className="flex items-center gap-1">
                {assistant.audioEnabled ? (
                  <>
                    <Volume2 className="h-4 w-4 text-green-600" />
                    <strong className="font-medium text-foreground">Audio:</strong>{" "}
                    Habilitado
                  </>
                ) : (
                  <>
                    <VolumeX className="h-4 w-4 text-muted-foreground" />
                    <strong className="font-medium text-foreground">Audio:</strong>{" "}
                    Deshabilitado
                  </>
                )}
              </span>

            </div>

          </CardContent>
        </Card>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Training Section */}
          <Card>
            <CardHeader>
              <CardTitle>Entrenamiento</CardTitle>
              <p className="text-sm text-muted-foreground">Define las instrucciones y comportamientos del asistente</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={trainingData}
                onChange={(e) => setTrainingData(e.target.value)}
                placeholder="Ej: Eres un asistente especializado en ventas. Siempre sé cordial y enfócate en identificar necesidades del cliente..."
                className="min-h-[300px] resize-none"
              />
              <Button onClick={handleSaveTraining} className="w-full">
                <Save className="mr-2 h-4 w-4" />
                Guardar Entrenamiento
              </Button>
            </CardContent>
          </Card>

          {/* Chat Simulator Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Chat Simulado</CardTitle>
                  <p className="text-sm text-muted-foreground">Prueba el comportamiento del asistente</p>
                </div>
                <Button variant="outline" size="sm" onClick={handleResetChat} disabled={chatMessages.length === 0}>
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Messages */}
              <div className="h-[300px] overflow-y-auto space-y-3 p-4 bg-muted/30 rounded-lg">
                {chatMessages.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                    Inicia una conversación enviando un mensaje
                  </div>
                ) : (
                  chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {message.role === "assistant" && (
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Bot className="h-4 w-4 text-primary" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-card border"
                          }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      {message.role === "user" && (
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                          <User className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  ))
                )}
                {isSending && (
                  <div className="flex gap-3 justify-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="bg-card border rounded-lg px-4 py-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <Input
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  placeholder="Escribe un mensaje..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                  disabled={isSending}
                />
                <Button onClick={handleSendMessage} disabled={!userMessage.trim() || isSending}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

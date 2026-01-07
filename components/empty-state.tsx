"use client"

import { Bot, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  onCreateClick: () => void
}

export function EmptyState({ onCreateClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
      <div className="rounded-full bg-muted p-6 mb-4">
        <Bot className="h-12 w-12 text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-semibold mb-2">No hay asistentes</h2>
      <p className="text-muted-foreground mb-6 max-w-sm">
        Comienza creando tu primer asistente de IA para automatizar interacciones con leads.
      </p>
      <Button onClick={onCreateClick} size="lg">
        <Plus className="mr-2 h-5 w-5" />
        Crear Primer Asistente
      </Button>
    </div>
  )
}

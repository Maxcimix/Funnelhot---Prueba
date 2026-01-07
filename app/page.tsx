"use client"

import { useEffect, useState } from "react"
import type { Assistant } from "@/lib/types"
import { getAssistants, saveAssistant, deleteAssistant, initializeSampleData } from "@/lib/storage"
import { AssistantCard } from "@/components/assistant-card"
import { AssistantModal } from "@/components/assistant-modal"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { Plus, Bot } from "lucide-react"

export default function HomePage() {
  const [assistants, setAssistants] = useState<Assistant[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editingAssistant, setEditingAssistant] = useState<Assistant | undefined>()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [assistantToDelete, setAssistantToDelete] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    setMounted(true)
    initializeSampleData()
    loadAssistants()
  }, [])

  const loadAssistants = () => {
    const data = getAssistants()
    setAssistants(data)
  }

  const handleCreateNew = () => {
    setEditingAssistant(undefined)
    setModalOpen(true)
  }

  const handleEdit = (assistant: Assistant) => {
    setEditingAssistant(assistant)
    setModalOpen(true)
  }

  const handleSave = (data: Omit<Assistant, "id" | "createdAt" | "updatedAt">) => {
    const now = new Date().toISOString()

    if (editingAssistant) {
      // Update existing
      const updated: Assistant = {
        ...editingAssistant,
        ...data,
        updatedAt: now,
      }
      saveAssistant(updated)
      toast({
        title: "Asistente actualizado",
        description: `${updated.name} ha sido actualizado exitosamente.`,
      })
    } else {
      // Create new
      const newAssistant: Assistant = {
        ...data,
        id: Date.now().toString(),
        createdAt: now,
        updatedAt: now,
      }
      saveAssistant(newAssistant)
      toast({
        title: "Asistente creado",
        description: `${newAssistant.name} ha sido creado exitosamente.`,
      })
    }

    loadAssistants()
    setModalOpen(false)
    setEditingAssistant(undefined)
  }

  const handleDeleteClick = (id: string) => {
    setAssistantToDelete(id)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (assistantToDelete) {
      const assistant = assistants.find((a) => a.id === assistantToDelete)
      deleteAssistant(assistantToDelete)
      loadAssistants()
      toast({
        title: "Asistente eliminado",
        description: `${assistant?.name || "El asistente"} ha sido eliminado exitosamente.`,
        variant: "destructive",
      })
    }
    setDeleteDialogOpen(false)
    setAssistantToDelete(null)
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Bot className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-balance">Gestión de Asistentes IA</h1>
              <p className="text-muted-foreground mt-1">
                Administra y entrena tus asistentes de inteligencia artificial
              </p>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        {assistants.length > 0 && (
          <div className="mb-6 flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
              {assistants.length} {assistants.length === 1 ? "asistente" : "asistentes"}
            </p>
            <Button onClick={handleCreateNew}>
              <Plus className="mr-2 h-4 w-4" />
              Crear Asistente
            </Button>
          </div>
        )}

        {/* Content */}
        {assistants.length === 0 ? (
          <EmptyState onCreateClick={handleCreateNew} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assistants.map((assistant) => (
              <AssistantCard
                key={assistant.id}
                assistant={assistant}
                onEdit={() => handleEdit(assistant)}
                onDelete={() => handleDeleteClick(assistant.id)}
              />
            ))}
          </div>
        )}

        {/* Modal */}
        <AssistantModal
          open={modalOpen}
          onClose={() => {
            setModalOpen(false)
            setEditingAssistant(undefined)
          }}
          onSave={handleSave}
          assistant={editingAssistant}
        />

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción no se puede deshacer. El asistente y todos sus datos de entrenamiento serán eliminados
                permanentemente.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive hover:bg-destructive/90">
                Eliminar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}

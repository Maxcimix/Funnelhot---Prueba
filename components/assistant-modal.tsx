"use client"

import { useState, useEffect } from "react"
import type { Assistant, Language, Tone } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, ChevronLeft, ChevronRight } from "lucide-react"

interface AssistantModalProps {
  open: boolean
  onClose: () => void
  onSave: (assistant: Omit<Assistant, "id" | "createdAt" | "updatedAt">) => void
  assistant?: Assistant
}

export function AssistantModal({ open, onClose, onSave, assistant }: AssistantModalProps) {
  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState<string[]>([])

  const [name, setName] = useState("")
  const [language, setLanguage] = useState<Language>("Español")
  const [tone, setTone] = useState<Tone>("Profesional")

  const [short, setShort] = useState(30)
  const [medium, setMedium] = useState(50)
  const [long, setLong] = useState(20)
  const [audioEnabled, setAudioEnabled] = useState(false)

  useEffect(() => {
    if (assistant) {
      setName(assistant.name)
      setLanguage(assistant.language)
      setTone(assistant.tone)
      setShort(assistant.responseLength.short)
      setMedium(assistant.responseLength.medium)
      setLong(assistant.responseLength.long)
      setAudioEnabled(assistant.audioEnabled)
    } else {
      setName("")
      setLanguage("Español")
      setTone("Profesional")
      setShort(30)
      setMedium(50)
      setLong(20)
      setAudioEnabled(false)
    }
    setStep(1)
    setErrors([])
  }, [assistant, open])

  const validateStep1 = (): boolean => {
    const newErrors: string[] = []

    if (name.trim().length < 3) {
      newErrors.push("El nombre debe tener al menos 3 caracteres")
    }

    if (!language) {
      newErrors.push("Debes seleccionar un idioma")
    }

    if (!tone) {
      newErrors.push("Debes seleccionar un tono")
    }

    setErrors(newErrors)
    return newErrors.length === 0
  }

  const validateStep2 = (): boolean => {
    const newErrors: string[] = []
    const total = short + medium + long

    if (total !== 100) {
      newErrors.push(`La suma de las longitudes debe ser 100%. Actual: ${total}%`)
    }

    setErrors(newErrors)
    return newErrors.length === 0
  }

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2)
      setErrors([])
    }
  }

  const handleBack = () => {
    setStep(1)
    setErrors([])
  }

  const handleSave = () => {
    if (validateStep2()) {
      onSave({
        name: name.trim(),
        language,
        tone,
        responseLength: { short, medium, long },
        audioEnabled,
        rules: assistant?.rules,
      })
      onClose()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{assistant ? "Editar Asistente" : "Crear Asistente"}</DialogTitle>
          <div className="flex items-center gap-2 pt-2">
            <div className={`h-2 flex-1 rounded-full ${step >= 1 ? "bg-primary" : "bg-muted"}`} />
            <div className={`h-2 flex-1 rounded-full ${step >= 2 ? "bg-primary" : "bg-muted"}`} />
          </div>
          <p className="text-sm text-muted-foreground">
            Paso {step} de 2: {step === 1 ? "Datos Básicos" : "Configuración de Respuestas"}
          </p>
        </DialogHeader>

        {errors.length > 0 && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <ul className="list-disc list-inside">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre del asistente *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Asistente de Ventas"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="language">Idioma *</Label>
              <Select value={language} onValueChange={(v) => setLanguage(v as Language)}>
                <SelectTrigger id="language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Español">Español</SelectItem>
                  <SelectItem value="Inglés">Inglés</SelectItem>
                  <SelectItem value="Portugués">Portugués</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tone">Tono *</Label>
              <Select value={tone} onValueChange={(v) => setTone(v as Tone)}>
                <SelectTrigger id="tone">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Formal">Formal</SelectItem>
                  <SelectItem value="Casual">Casual</SelectItem>
                  <SelectItem value="Profesional">Profesional</SelectItem>
                  <SelectItem value="Amigable">Amigable</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={handleNext}>
                Siguiente
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-3">
              <Label>Longitud de respuestas * (debe sumar 100%)</Label>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="short" className="text-sm font-normal">
                    Cortas
                  </Label>
                  <span className="text-sm font-medium">{short}%</span>
                </div>
                <Input
                  id="short"
                  type="number"
                  min="0"
                  max="100"
                  value={short}
                  onChange={(e) => setShort(Number(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="medium" className="text-sm font-normal">
                    Medias
                  </Label>
                  <span className="text-sm font-medium">{medium}%</span>
                </div>
                <Input
                  id="medium"
                  type="number"
                  min="0"
                  max="100"
                  value={medium}
                  onChange={(e) => setMedium(Number(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="long" className="text-sm font-normal">
                    Largas
                  </Label>
                  <span className="text-sm font-medium">{long}%</span>
                </div>
                <Input
                  id="long"
                  type="number"
                  min="0"
                  max="100"
                  value={long}
                  onChange={(e) => setLong(Number(e.target.value))}
                />
              </div>

              <div className="pt-2 text-sm text-muted-foreground">
                Total:{" "}
                <span className={`font-medium ${short + medium + long === 100 ? "text-primary" : "text-destructive"}`}>
                  {short + medium + long}%
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="audio"
                checked={audioEnabled}
                onCheckedChange={(checked) => setAudioEnabled(checked as boolean)}
              />
              <Label htmlFor="audio" className="font-normal cursor-pointer">
                Habilitar respuestas de audio
              </Label>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={handleBack}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Atrás
              </Button>
              <Button onClick={handleSave}>Guardar</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

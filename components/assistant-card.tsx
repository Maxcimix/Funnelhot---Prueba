"use client"

import type { Assistant } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreVertical, Edit, Trash2, GraduationCap, Volume2, VolumeX } from "lucide-react"
import Link from "next/link"

interface AssistantCardProps {
  assistant: Assistant
  onEdit: () => void
  onDelete: () => void
}

export function AssistantCard({ assistant, onEdit, onDelete }: AssistantCardProps) {
  return (
    <Card className="group hover:border-primary/50 transition-all duration-200 hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">{assistant.name}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {assistant.audioEnabled ? <Volume2 className="h-4 w-4 text-primary" /> : <VolumeX className="h-4 w-4" />}
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onEdit}>
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/${assistant.id}`}>
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Entrenar
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Idioma:</span>
            <span className="font-medium">{assistant.language}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Tono:</span>
            <span className="font-medium">{assistant.tone}</span>
          </div>
          <div className="pt-2 border-t">
            <div className="text-xs text-muted-foreground mb-2">Longitud de respuestas:</div>
            <div className="flex gap-2">
              <div className="flex-1">
                <div className="text-xs text-muted-foreground mb-1">Corta</div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-chart-1" style={{ width: `${assistant.responseLength.short}%` }} />
                </div>
                <div className="text-xs font-medium mt-1">{assistant.responseLength.short}%</div>
              </div>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground mb-1">Media</div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-chart-2" style={{ width: `${assistant.responseLength.medium}%` }} />
                </div>
                <div className="text-xs font-medium mt-1">{assistant.responseLength.medium}%</div>
              </div>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground mb-1">Larga</div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-chart-3" style={{ width: `${assistant.responseLength.long}%` }} />
                </div>
                <div className="text-xs font-medium mt-1">{assistant.responseLength.long}%</div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

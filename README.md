# Prueba tecnica - Funnelhot

Sistema completo de gestión de asistentes de inteligencia artificial para automatizar interacciones con leads.

## 🔧 Requisitos Previos

- **Node.js**: versión 18.x o superior
- **npm**: versión 9.x o superior (incluido con Node.js)


## Instalación


## Instalar dependencias
``` bash
npm install
```

##  Ejecución

### Modo Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

### Build de Producción

```bash
# Crear build optimizado
npm run build

# Ejecutar build de producción
npm start
```


## Estructura del Proyecto

```
proyecto/
├── app/                        # Next.js App Router
│   ├── [id]/                   # Página de entrenamiento (ruta dinámica)
│   │   └── page.tsx
│   ├── layout.tsx              # Layout principal
│   ├── page.tsx                # Página de listado
│   └── globals.css             # Estilos globales
│
├── components/                 # Componentes React
│   ├── ui/                     # Componentes base de shadcn/ui
│   ├── assistant-card.tsx      # Tarjeta de asistente
│   ├── assistant-modal.tsx     # Modal de creación/edición
│   └── empty-state.tsx         # Estado vacío
│
├── lib/                        # Lógica de negocio
│   ├── types.ts                # Tipos TypeScript
│   ├── storage.ts              # Gestión de localStorage
│   ├── chat-responses.ts       # Respuestas simuladas
│   └── utils.ts                # Utilidades
│
├── hooks/                      # Custom hooks
│   ├── use-toast.ts
│   └── use-mobile.ts
│
├── public/                     # Archivos estáticos
├── DOCUMENTATION.md            # Documentación técnica completa
└── README.md                   # Este archivo
```

## 🛠️ Tecnologías

- **Framework**: Next.js 16 con App Router
- **Lenguaje**: TypeScript
- **UI Components**: shadcn/ui (Radix UI + Tailwind CSS)
- **Estilos**: Tailwind CSS v4
- **Iconos**: Lucide React
- **Persistencia**: localStorage (browser API)
- **Notificaciones**: Sistema de toasts personalizado

## 🎯 Funcionalidades

### 1. Página Principal (Listado)

- **Grid responsivo** de asistentes
- **Tarjetas informativas** con:
  - Nombre, idioma, tono
  - Visualización de porcentajes de longitud de respuestas
  - Indicador de audio habilitado/deshabilitado
  - Menú de acciones (Editar, Entrenar, Eliminar)
- **Estado vacío** cuando no hay asistentes
- **Botón de creación** prominente

### 2. Modal de Creación/Edición

**Paso 1: Datos Básicos**
- Nombre del asistente (mín. 3 caracteres)
- Idioma (Español, Inglés, Portugués)
- Tono (Formal, Casual, Profesional, Amigable)

**Paso 2: Configuración de Respuestas**
- Porcentajes de longitud (Corta, Media, Larga)
- Validación: suma debe ser 100%
- Checkbox para audio

**Características**:
- Indicador visual de paso actual
- Validaciones en tiempo real
- Mensajes de error claros
- Navegación fluida entre pasos

### 3. Página de Entrenamiento

**Sección de Entrenamiento**:
- Editor de texto para instrucciones
- Persistencia automática en localStorage
- Feedback visual al guardar

**Simulador de Chat**:
- Interfaz de mensajería moderna
- Respuestas simuladas con delay (1.5s)
- Diferenciación visual usuario/asistente
- Historial persistente
- Botón para reiniciar conversación

### 4. Eliminación

- Diálogo de confirmación antes de eliminar
- Eliminación en cascada (asistente + training + chat)
- Feedback con notificación
- Actualización inmediata del listado

## 🐛 Solución de Problemas

### Error: "localStorage is not defined"

**Causa**: Intento de acceder a localStorage en servidor (SSR)

**Solución**: Ya implementada con checks `typeof window !== 'undefined'`

### Los datos no persisten

**Causa**: localStorage puede estar deshabilitado o lleno

**Solución**:
1. Verifique que localStorage esté habilitado en su navegador
2. Limpie el storage: `localStorage.clear()`
3. Verifique modo incógnito (algunos navegadores limitan storage)

### Error de hidratación (Hydration error)

**Causa**: Diferencia entre renderizado servidor/cliente

**Solución**: Ya implementada con estado `mounted` en componentes

## 📊 Características Implementadas vs Requisitos

| Requisito | Estado | Notas |
|-----------|--------|-------|
| Listado de asistentes | ✅ | Con grid responsivo |
| Crear asistente | ✅ | Modal de 2 pasos |
| Editar asistente | ✅ | Reutiliza mismo modal |
| Eliminar asistente | ✅ | Con confirmación |
| Entrenar asistente | ✅ | Página dedicada |
| Chat simulado | ✅ | Con delay de 1.5s |
| Validaciones | ✅ | Tiempo real con feedback |
| Persistencia localStorage | ✅ | Todo persiste correctamente |
| Diseño responsive | ✅ | Mobile-first |
| Estados de loading/error | ✅ | Toasts y spinners |
| Datos de ejemplo | ✅ | 2 asistentes precargados |



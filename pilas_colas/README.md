# Laboratorio 2: Pilas y Colas (TypeScript)

Este repositorio implementa los retos del Laboratorio 2 (Pilas y Colas) usando TypeScript. Incluye una biblioteca de estructuras lineales (`Stack` y `Queue`), simulaciones listas para ejecutar y una interfaz de línea de comandos (CLI) para interactuar con cada reto.

## Requisitos
- Node.js 18+
- npm (instalado con Node)

## Instalación
```bash
npm install
```

Esto generará la carpeta `node_modules` y dejará listo el entorno TypeScript.

## Estructura principal
```
pilas_colas/
 ├─ src/
 │   ├─ estructuras_lineales.ts   # Implementa Stack y Queue genéricos
 │   ├─ historial_navegador.ts    # Reto A: Historial de navegación (Pila)
 │   └─ simulador_cajero.ts       # Reto B: Cajero automático (Cola)
 ├─ tsconfig.json                 # Configuración de TypeScript
 ├─ package.json                  # Scripts y dependencias
 
```

## Scripts disponibles
| Comando | Descripción |
|---------|-------------|
| `npm run historial` | Inicia el CLI del historial de navegador. |
| `npm run cajero` | Inicia el CLI del simulador de cajero. |

## Uso del CLI (Historial de Navegación)
```bash
npm run historial
```
Comandos dentro del CLI:
- `visit <url>` → Visitar una nueva página (se apila la anterior)
- `back` → Regresar a la página previa
- `current` → Mostrar página actual
- `show` → Mostrar la pila completa
- `demo` → Ejecutar secuencia de ejemplo
- `exit` → Salir del programa

## Uso del CLI (Cajero Automático)
```bash
npm run cajero
```
Comandos dentro del CLI:
- `agregar <nombre> <transacción>` → Agrega un cliente a la cola. Transacciones válidas: `retiro`, `consignacion`, `consulta`
- `atender` → Atiende clientes en orden FIFO
- `mostrar` → Muestra la fila actual
- `demo` → Ejecuta una secuencia de ejemplo
- `salir` → Salir del programa




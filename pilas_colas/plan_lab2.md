# Plan de Trabajo - Laboratorio 2: Pilas y Colas

## 1. Análisis del Problema
- **Objetivo general:** Implementar algoritmos basados en Pilas (LIFO) y Colas (FIFO) en **TypeScript**, simulando escenarios reales (historial de navegador y fila de cajero) para afianzar el uso de estructuras lineales.
- **Requisitos técnicos:** Node.js 18+ con soporte para TypeScript, entorno VS Code u otro similar. Repasar estructuras básicas en TS y métodos de arreglos (`push`, `pop`, `shift`, `unshift`).
- **Reto A (Pila - Historial de Navegación):**
  - Simular un navegador donde el usuario ingresa URLs.
  - "Atrás" debe eliminar la página actual (pop) y mostrar la anterior.
- **Reto B (Cola - Cajero):**
  - Gestionar fila de clientes con comportamiento FIFO.
  - Clase `Turno` con nombre y tipo de transacción.
  - Insertar al menos 5 clientes y procesarlos en orden usando `pop(0)` o estructura cola.
- **Pautas generales:**
  - Crear `estructuras_lineales.py` con clases `Pila` (push/pop) y `Cola` (enqueue/dequeue).
  - Evidencias: PDF (máx. 8 páginas) con capturas, código, conclusiones y referencias (normas APA/Icontec, Arial 11).
  - Entregar comprimido `.zip/.rar` con archivos `.py` y `codigo_Lab2.txt` con el código.

## 2. Pasos para la Implementación
1. **Preparación del entorno**
   - Verificar Node.js ≥ 18 instalado y configurar TypeScript (tsconfig, `npm init -y`, instalar `ts-node`/`tsx` para ejecución).
   - Crear carpeta `pilas_colas` (ya existe) y archivo `estructuras_lineales.ts`.

2. **Definir clases base** (`estructuras_lineales.ts`)
   - Implementar clase `Pila<T>` con métodos: `push(valor: T)`, `pop(): T | undefined`, `peek()`, `estaVacia()`, `toString()`.
   - Implementar clase `Cola<T>` con métodos: `enqueue(valor: T)`, `dequeue(): T | undefined`, `frente()`, `estaVacia()`, `toString()`.
   - Exportar las clases para reutilizarlas en los retos.

3. **Desarrollar Reto A (Historial de Navegación)**
   - Crear archivo `historial_navegador.ts`.
   - Reutilizar clase `Pila<string>` para almacenar URLs.
   - Permitir ingresar nuevas páginas (push) y retroceder (pop), mostrando siempre cuál es la página actual.
   - Incluir función `retroceder()` y mensajes por consola; preparar casos de prueba automatizados o simulados.
   - Agregar capturas de ejecución (usar `ts-node`/`tsx historial_navegador.ts`).

4. **Desarrollar Reto B (Simulador de Cajero)**
   - Crear archivo `simulador_cajero.ts`.
   - Definir interfaz o clase `Turno` con `nombre` y `tipoTransaccion`.
   - Usar clase `Cola<Turno>` para administrar la fila.
   - Insertar mínimo 5 clientes, procesarlos en orden con mensajes de atención, y permitir agregar más para pruebas.

5. **Archivo `codigo_Lab2.txt`**
   - Copiar en texto plano las implementaciones TypeScript relevantes (clases y simulaciones).

6. **Generación de evidencias**
   - Ejecutar ambos programas (via `ts-node`/`tsx`) y capturar pantalla de resultados.
   - Redactar documento PDF (`laboratorio2_Nombre_Apellido.pdf`) con: portada, objetivos, explicación de implementación, capturas, conclusiones y referencias.

7. **Empaquetado final**
   - Crear carpeta con todos los `.ts`, el PDF y `codigo_Lab2.txt`.
   - Compilar a JavaScript (`tsc`) si lo exige el docente y agregar carpeta `dist/`.
   - Comprimir como `PilaCola_Nombre_Apellido.zip` (o `.rar`).
   - Verificar que el ZIP abra correctamente.

8. **Checklist previo a entrega**
   - [ ] Clases `Pila` y `Cola` en TypeScript implementadas y exportadas.
   - [ ] Programas de Historial y Cajero probados (TS ejecutable con `ts-node` o compilado a JS).
   - [ ] `codigo_Lab2.txt` actualizado con el código TypeScript.
   - [ ] PDF con capturas y conclusiones terminado.
   - [ ] Archivo compilado/comprimido creado con la estructura solicitada.

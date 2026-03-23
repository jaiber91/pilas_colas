import readline from 'readline';
import { Stack } from './estructuras_lineales';

class BrowserHistory {
  private historyStack: Stack<string> = new Stack<string>();
  private currentPage?: string;

  visit(url: string): void {
    if (this.currentPage) {
      this.historyStack.push(this.currentPage);
    }
    this.currentPage = url;
    console.log(`Visitando: ${url}`);
    this.showState();
  }

  goBack(): void {
    if (this.historyStack.isEmpty()) {
      console.log('No hay páginas anteriores en el historial.');
      return;
    }
    const previousPage = this.historyStack.pop();
    if (!previousPage) {
      console.log('No se pudo recuperar la página anterior.');
      return;
    }
    this.currentPage = previousPage;
    console.log(`Retrocediendo a: ${previousPage}`);
    this.showState();
  }

  getCurrentPage(): string {
    return this.currentPage ?? 'Sin páginas visitadas';
  }

  getHistorySnapshot(): string {
    return this.historyStack.toString();
  }

  private showState(): void {
    console.log(`   • Current page: ${this.getCurrentPage()}`);
    console.log(`   • History (stack): ${this.historyStack.toString()}\n`);
  }
}

function runHistorySimulation(): void {
  const browser = new BrowserHistory();

  browser.visit('https://unir.edu.co');
  browser.visit('https://portal.unir.edu.co');
  browser.visit('https://campus.unir.edu.co');
  browser.goBack();
  browser.goBack();
  browser.goBack();
}

function runHistoryCLI(): void {
  const browser = new BrowserHistory();
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log('=== CLI Historial de Navegación ===');
  console.log('Comandos disponibles:');
  console.log('  visit <url>     -> ir a una nueva página');
  console.log('  back            -> regresar a la página anterior');
  console.log('  current         -> mostrar página actual');
  console.log('  show            -> mostrar pila completa');
  console.log('  demo            -> ejecutar secuencia de ejemplo');
  console.log('  exit            -> cerrar el programa');

  const prompt = (): void => {
    rl.question('browser> ', (answer) => {
      const [rawCommand, ...rest] = answer.trim().split(' ');
      const command = rawCommand?.toLowerCase();

      if (!command) {
        prompt();
        return;
      }

      switch (command) {
        case 'visit':
          if (rest.length === 0) {
            console.log('Por favor ingresa una URL (visit <url>).');
          } else {
            browser.visit(rest.join(' '));
          }
          break;
        case 'back':
          browser.goBack();
          break;
        case 'current':
          console.log(`Página actual: ${browser.getCurrentPage()}`);
          break;
        case 'show':
          console.log(`Contenido de la pila: ${browser.getHistorySnapshot()}`);
          console.log(`Página actual: ${browser.getCurrentPage()}`);
          break;
        case 'demo':
          runHistorySimulation();
          break;
        case 'exit':
          rl.close();
          return;
        default:
          console.log('Comando no reconocido.');
      }
      prompt();
    });
  };

  prompt();
}

runHistoryCLI();

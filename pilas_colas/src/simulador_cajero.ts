import readline from 'readline';
import { Queue } from './estructuras_lineales';

type TransactionType = 'Withdrawal' | 'Deposit' | 'Inquiry';

interface Ticket {
  customerName: string;
  transactionType: TransactionType;
}

const transactionMap: Record<string, TransactionType> = {
  retiro: 'Withdrawal',
  consignacion: 'Deposit',
  consignación: 'Deposit',
  deposito: 'Deposit',
  depósito: 'Deposit',
  consulta: 'Inquiry'
};

class ATMQueueSimulator {
  private customerQueue: Queue<Ticket> = new Queue<Ticket>();

  constructor(initialCustomers: Ticket[] = []) {
    initialCustomers.forEach((customer) => this.customerQueue.enqueue(customer));
  }

  addCustomer(customer: Ticket): void {
    this.customerQueue.enqueue(customer);
    console.log(`Cliente agregado: ${customer.customerName} (${customer.transactionType})`);
  }

  serveCustomers(): void {
    if (this.customerQueue.isEmpty()) {
      console.log('No hay clientes en la fila.');
      return;
    }
    console.log('\n▶ Iniciando atención de clientes...');
    let currentTicket = this.customerQueue.dequeue();
    while (currentTicket) {
      console.log(`Atendiendo a ${currentTicket.customerName} | Transacción: ${currentTicket.transactionType}`);
      currentTicket = this.customerQueue.dequeue();
    }
    console.log('Fila vacía. Todos los clientes han sido atendidos.');
  }

  showQueue(): void {
    console.log(`Fila actual: ${this.customerQueue.toString()}`);
  }

  getQueueSnapshot(): string {
    return this.customerQueue.toString();
  }
}

function runATMSimulation(): void {
  const baseCustomers: Ticket[] = [
    { customerName: 'Ana', transactionType: 'Withdrawal' },
    { customerName: 'Luis', transactionType: 'Deposit' },
    { customerName: 'María', transactionType: 'Inquiry' },
    { customerName: 'Carlos', transactionType: 'Withdrawal' },
    { customerName: 'Laura', transactionType: 'Deposit' }
  ];

  const atmSimulator = new ATMQueueSimulator(baseCustomers);
  atmSimulator.showQueue();
  atmSimulator.addCustomer({ customerName: 'Diego', transactionType: 'Withdrawal' });
  atmSimulator.showQueue();
  atmSimulator.serveCustomers();
}

function runATMCLI(): void {
  const simulator = new ATMQueueSimulator();
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log('=== CLI Cajero Automático ===');
  console.log('Comandos disponibles:');
  console.log('  agregar <nombre> <transacción> -> agrega cliente (transacción: retiro, consignacion, consulta)');
  console.log('  atender                        -> atender clientes en orden');
  console.log('  mostrar                        -> mostrar fila actual');
  console.log('  demo                           -> ejecutar secuencia de ejemplo');
  console.log('  salir                          -> cerrar el programa');

  const prompt = (): void => {
    rl.question('cajero> ', (answer) => {
      const [rawCommand, ...rest] = answer.trim().split(' ');
      const command = rawCommand?.toLowerCase();

      if (!command) {
        prompt();
        return;
      }

      switch (command) {
        case 'agregar':
          if (rest.length < 2) {
            console.log('Uso: agregar <nombre> <transacción>.');
            break;
          }
          {
            const nombre = rest[0];
            const transRaw = rest[1];
            const transKey = transRaw?.toLowerCase();
            const transaction = transKey ? transactionMap[transKey] : undefined;
            if (!transaction) {
              console.log('Transacción inválida. Usa: retiro, consignacion, consulta.');
              break;
            }
            simulator.addCustomer({ customerName: nombre ?? 'Cliente', transactionType: transaction });
          }
          break;
        case 'atender':
          simulator.serveCustomers();
          break;
        case 'mostrar':
          console.log(`Fila actual: ${simulator.getQueueSnapshot()}`);
          break;
        case 'demo':
          runATMSimulation();
          break;
        case 'salir':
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

runATMCLI();

export class Stack<T> {
  private items: T[] = [];

  private formatElement(element: T): string {
    if (element === null || element === undefined) {
      return String(element);
    }
    if (typeof element === 'object') {
      return JSON.stringify(element);
    }
    return String(element);
  }

  push(value: T): void {
    this.items.push(value);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }

  toString(): string {
    const content = this.items.map((item) => this.formatElement(item)).join(', ');
    return `[${content}]`;
  }
}

export class Queue<T> {
  private items: T[] = [];

  private formatElement(element: T): string {
    if (element === null || element === undefined) {
      return String(element);
    }
    if (typeof element === 'object') {
      return JSON.stringify(element);
    }
    return String(element);
  }

  enqueue(value: T): void {
    this.items.push(value);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  front(): T | undefined {
    return this.items[0];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }

  toString(): string {
    const content = this.items.map((item) => this.formatElement(item)).join(', ');
    return `[${content}]`;
  }
}

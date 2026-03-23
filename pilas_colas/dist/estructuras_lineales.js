"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cola = exports.Pila = void 0;
class Pila {
    constructor() {
        this.elementos = [];
    }
    push(valor) {
        this.elementos.push(valor);
    }
    pop() {
        return this.elementos.pop();
    }
    peek() {
        return this.elementos[this.elementos.length - 1];
    }
    estaVacia() {
        return this.elementos.length === 0;
    }
    tamanio() {
        return this.elementos.length;
    }
    toString() {
        return `[${this.elementos.join(', ')}]`;
    }
}
exports.Pila = Pila;
class Cola {
    constructor() {
        this.elementos = [];
    }
    enqueue(valor) {
        this.elementos.push(valor);
    }
    dequeue() {
        return this.elementos.shift();
    }
    frente() {
        return this.elementos[0];
    }
    estaVacia() {
        return this.elementos.length === 0;
    }
    tamanio() {
        return this.elementos.length;
    }
    toString() {
        return `[${this.elementos.join(', ')}]`;
    }
}
exports.Cola = Cola;
//# sourceMappingURL=estructuras_lineales.js.map
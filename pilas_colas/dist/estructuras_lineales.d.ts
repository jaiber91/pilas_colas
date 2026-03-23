export declare class Pila<T> {
    private elementos;
    push(valor: T): void;
    pop(): T | undefined;
    peek(): T | undefined;
    estaVacia(): boolean;
    tamanio(): number;
    toString(): string;
}
export declare class Cola<T> {
    private elementos;
    enqueue(valor: T): void;
    dequeue(): T | undefined;
    frente(): T | undefined;
    estaVacia(): boolean;
    tamanio(): number;
    toString(): string;
}
//# sourceMappingURL=estructuras_lineales.d.ts.map
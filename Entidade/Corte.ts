export class Cortes {
tipo: string;
preço: number;

constructor (tipo: string, preço: number){
this.tipo = tipo;
this.preço = preço
}

ListarCortes () {
    return (`Tipo: ${this.tipo} - Preço: R$ ${this.preço}`);
}
}
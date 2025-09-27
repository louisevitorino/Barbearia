import { Cortes } from "./Corte"
import { Funcionario } from "./Funcionario"

export class Cliente {
Nome: string;
Idade: number;

    constructor (Nome: string, Id: string, Idade: number){
    this.Nome = Nome;
    this.Idade = Idade;
    }

IdentificarCliente (){
    return (`O/A cliente ${this.Nome} tem idade de ${this.Idade} anos`)
}

EscolherCorte (corte: Cortes) {
    let precoFinal = corte.preço;
    let mensagemDesconto = "";

    if (this.Idade < 18) {
      precoFinal *= 0.7;
      mensagemDesconto = " (30% de desconto aplicado para clientes menores de 18 anos)";
    }

    return `O/A cliente ${this.Nome} escolheu o corte ${corte.tipo} e pagou R$ ${precoFinal.toFixed(2)} reais.${mensagemDesconto}`;
  }

EscolherFuncionario (funcionario: Funcionario){
    return (`O/A cliente ${this.Nome} escolheu o/a funcionario(a) ${funcionario.Nome} de matrícula ${funcionario.Matricula}.`)
}
}

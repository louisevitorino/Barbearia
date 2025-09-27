import { Cortes } from "./Entidade/Corte"
import { Cliente } from "./Entidade/Cliente"
import { Funcionario } from "./Entidade/Funcionario"

const Chanel = new Cortes ("Chanel", 50)
const Moicano = new Cortes ("Moicano", 45)
const Franja = new Cortes ("Franja", 37)
const Militar = new Cortes ("Militar", 30)

const Rodrigo = new Cliente ("Rodrigo", "087770", 45)
const Louise = new Cliente ("Louise", "257838", 34)
const Guilherme = new Cliente ("Guilherme", "137314", 13)

const Lucia = new Funcionario ("Lucia Vitorino", "123", "999023038", "Rua Carlos Costa", "11")
const Eliana = new Funcionario ("Eliana Teixeira", "456", "998251987", "Rua Magalhaes Castro", "12")
const Hugo = new Funcionario ("Hugo Lima", "789", "997755652", "Rua General Belford", "13")

const cortes = [Chanel, Moicano, Franja, Militar];
console.log ("Lista de Cortes")
cortes.forEach (corte => console.log(corte.ListarCortes()))

console.log (Louise.IdentificarCliente())
console.log (Louise.EscolherFuncionario(Eliana))
console.log (Louise.EscolherCorte(Chanel));

console.log (Guilherme.IdentificarCliente())
console.log (Guilherme.EscolherFuncionario(Hugo));
console.log (Guilherme.EscolherCorte(Moicano));
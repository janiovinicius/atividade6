import { Injectable } from '@nestjs/common';
import { Produto } from './modelo/produto';

@Injectable()
export class AppService {
  //Array de Clientes
  private listaProdutos: Array<Produto> = [];

  constructor() {
    const prod1 = new Produto(1, 'arroz', 'abc', 10.33);
    const prod2 = new Produto(2, 'feijao', 'xyz', 5.2);
    const prod3 = new Produto(3, 'farinha', 'vtf', 2.49);

    //Adiciona os objetos ao array
    this.listaProdutos.push(prod1, prod2, prod3);

    console.log(this.listaProdutos);
  }

  public listarTodos(): Array<Produto> {
    return this.listaProdutos;
  }

  public buscarPorCodigo(codigo: number): Produto {
    const check = this.listaProdutos.find(
      (produto) => produto.codigo == codigo,
    );
    if (check) {
      return check;
    }
    return new Produto(NaN, 'Produto não encontrado', 'Não encontrado', NaN);
  }

  public salvar(produto: Produto): Produto {
    console.log(produto);

    const check = this.listaProdutos.find(
      (p) =>
        p.descricao == produto.descricao &&
        p.marca == produto.marca &&
        p.valor == produto.valor,
    );
    if (!check) {
      const incluirProduto = new Produto(
        this.obterProximoCodigo(),
        produto.descricao,
        produto.marca,
        produto.valor,
      );

      this.listaProdutos.push(incluirProduto);
      console.log(incluirProduto);
      return incluirProduto;
    } else {
      return check;
    }
  }

  public atualizar(codigo: number, produto: Produto): Produto {
    //Encontra o índice do registro que será atualizado
    const indice = this.listaProdutos.findIndex(
      (produto) => produto.codigo == codigo,
    );

    //Atualiza o registro
    this.listaProdutos[indice] = produto;
    return produto;
  }

  public excluir(codigo: number): void {
    //Encontra o índice do registro que será removido
    const indice = this.listaProdutos.findIndex(
      (produto) => produto.codigo == codigo,
    );
    //Remove o registo do array
    if (indice !== -1) {
      this.listaProdutos.splice(indice, 1);
    } else {
      return console.log(
        `Produto com código ${codigo} não encontrado para exclusão.`,
      );
    }
  }

  //Apenas para simular a chave incremental do banco de dados
  //Retorna o próximo valor do identificado para que não
  //haja duplicidade de identificadores
  public obterProximoCodigo(): number {
    if (this.listaProdutos.length == 0) {
      return 1;
    } else {
      //Obtém o último registro do array
      const ultimoRegistro = this.listaProdutos[this.listaProdutos.length - 1];

      //Incrementa o identificador
      //para ser usado um novo registro
      return ultimoRegistro.codigo + 1;
    }
  }
}

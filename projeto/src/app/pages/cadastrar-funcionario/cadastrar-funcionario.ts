import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Funcionario } from '../../models/funcionario';
import { FuncionarioService } from '../../services/funcionario.service';

@Component({
  selector: 'app-cadastrar-funcionario',
  imports: [FormsModule],
  templateUrl: './cadastrar-funcionario.html',
  styleUrl: './cadastrar-funcionario.css',
})
export class CadastrarFuncionario {
  private readonly funcionarioService = inject(FuncionarioService);

  readonly nome = signal('');
  readonly email = signal('');
  readonly cpf = signal('');
  readonly setor = signal('');
  readonly cargo = signal('');
  readonly endereco = signal('');
  readonly mensagem = signal('');
  readonly erro = signal('');

  cadastrarFuncionario(): void {
    this.mensagem.set('');
    this.erro.set('');

    const novoFuncionario: Funcionario = {
      nome: this.nome(),
      email: this.email(),
      cpf: this.cpf(),
      setor: this.setor(),
      cargo: this.cargo(),
      endereco: this.endereco(),
    };

    this.funcionarioService.cadastrar(novoFuncionario).subscribe({
      next: () => {
        this.mensagem.set('Funcionário cadastrado com sucesso!');
        this.nome.set('');
        this.email.set('');
        this.cpf.set('');
        this.setor.set('');
        this.cargo.set('');
        this.endereco.set('');
      },
      error: () => {
        this.erro.set('Erro ao cadastrar funcionário. Por favor, tente novamente.');
      },
    });
  }
}

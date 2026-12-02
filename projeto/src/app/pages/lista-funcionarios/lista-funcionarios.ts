import { Component, OnInit, inject, signal } from '@angular/core';
import { Funcionario } from '../../models/funcionario';
import { FuncionarioService } from '../../services/funcionario.service';

@Component({
  selector: 'app-lista-funcionarios',
  templateUrl: './lista-funcionarios.html',
  styleUrl: './lista-funcionarios.css',
})
export class ListaFuncionarios implements OnInit {
  private readonly funcionarioService = inject(FuncionarioService);

  readonly funcionarios = signal<Funcionario[]>([]);
  readonly carregando = signal(true);
  readonly erro = signal('');

  ngOnInit(): void {
    this.funcionarioService.listar().subscribe({
      next: (funcionarios) => {
        this.funcionarios.set(funcionarios);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar os funcionários. Tente novamente.');
        this.carregando.set(false);
      },
    });
  }
}

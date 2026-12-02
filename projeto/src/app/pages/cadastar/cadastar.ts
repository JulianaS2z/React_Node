import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-cadastar',
  imports: [FormsModule],
  templateUrl: './cadastar.html',
  styleUrl: './cadastar.css',
})
export class Cadastar {
  private readonly usuarioService = inject(UsuarioService);

  nome = signal('');
  email = signal('');
  telefone = signal('');

  mensagem = signal('');
  erro = signal('');

  cadastrarUsuario(): void {
    this.mensagem.set('');
    this.erro.set('');

    const novoUsuario: Usuario = {
      nome: this.nome(),
      email: this.email(),
      telefone: this.telefone(),
    };

    this.usuarioService.cadastrar(novoUsuario).subscribe({
      next: () => {
        this.mensagem.set('Usuário cadastrado com sucesso!');
        this.nome.set('');
        this.email.set('');
        this.telefone.set('');
      },
      error: () => {
        this.erro.set('Erro ao cadastrar usuário. Por favor, tente novamente.');
      },
    });
  }
}

import { Component, OnInit, inject, signal } from '@angular/core';
import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-home-usuario',
  templateUrl: './home-usuario.html',
  styleUrl: './home-usuario.css',
})
export class AdicionarUsuario implements OnInit {
  private readonly usuarioService = inject(UsuarioService);

  readonly usuarios = signal<Usuario[]>([]);
  readonly carregando = signal(true);
  readonly erro = signal('');

  ngOnInit(): void {
    this.usuarioService.listar().subscribe({
      next: (usuarios) => {
        this.usuarios.set(usuarios);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar os usuários. Tente novamente.');
        this.carregando.set(false);
      },
    });
  }
}

import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-home-usuario',
  imports: [FormsModule],
  templateUrl: './home-usuario.html',
  styleUrl: './home-usuario.css',
})

export class AdicionarUsuario implements OnInit {
  private usuarioService = inject(UsuarioService);

  nome = '';
  email = '';
  usuarios: Usuario[] = [];

  ngOnInit(): void {
    this.usuarioService.listar().subscribe({
      next: (usuarios) => this.usuarios = usuarios,
    });
  }

  adicionarUsuario(): void {
    const usuario: Usuario = { nome: this.nome, email: this.email };
    this.usuarios = [...this.usuarios, usuario];
    this.usuarioService.cadastrar(usuario).subscribe({
      next: (usuarioCadastrado) => {
        this.usuarios = this.usuarios.map((item) =>
          item === usuario ? usuarioCadastrado : item
        );
      },
    });
    this.nome = '';
    this.email = '';
  }

  excluirUsuario(usuarioParaExcluir: Usuario): void {
    this.usuarios = this.usuarios.filter((usuario) => usuario !== usuarioParaExcluir);
    if (usuarioParaExcluir.id !== undefined) {
      this.usuarioService.excluir(String(usuarioParaExcluir.id)).subscribe();
    }
  }
}

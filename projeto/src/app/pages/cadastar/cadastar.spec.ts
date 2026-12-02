import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { UsuarioService } from '../../services/usuario.service';

import { Cadastar } from './cadastar';

describe('Cadastar', () => {
  let component: Cadastar;
  let fixture: ComponentFixture<Cadastar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cadastar],
      providers: [
        {
          provide: UsuarioService,
          useValue: { cadastrar: () => of({}) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Cadastar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should submit signal values and clear the form after success', () => {
    component.nome.set('Ana');
    component.email.set('ana@example.com');
    component.telefone.set('123');

    component.cadastrarUsuario();

    expect(component.mensagem()).toBe('Usuário cadastrado com sucesso!');
    expect(component.nome()).toBe('');
    expect(component.email()).toBe('');
    expect(component.telefone()).toBe('');
  });
});

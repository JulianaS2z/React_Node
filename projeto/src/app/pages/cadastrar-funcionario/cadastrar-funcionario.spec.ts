import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Funcionario } from '../../models/funcionario';
import { FuncionarioService } from '../../services/funcionario.service';
import { CadastrarFuncionario } from './cadastrar-funcionario';

describe('CadastrarFuncionario', () => {
  let component: CadastrarFuncionario;
  let fixture: ComponentFixture<CadastrarFuncionario>;
  let funcionarioCadastrado: Funcionario | undefined;

  beforeEach(async () => {
    funcionarioCadastrado = undefined;

    await TestBed.configureTestingModule({
      imports: [CadastrarFuncionario],
      providers: [
        {
          provide: FuncionarioService,
          useValue: {
            cadastrar: (funcionario: Funcionario) => {
              funcionarioCadastrado = funcionario;
              return of(funcionario);
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CadastrarFuncionario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should post all fields and reset signals after success', () => {
    component.nome.set('Ana');
    component.email.set('ana@example.com');
    component.cpf.set('123');
    component.setor.set('TI');
    component.cargo.set('Analista');
    component.endereco.set('Rua A');

    component.cadastrarFuncionario();

    expect(funcionarioCadastrado).toEqual({
      nome: 'Ana',
      email: 'ana@example.com',
      cpf: '123',
      setor: 'TI',
      cargo: 'Analista',
      endereco: 'Rua A',
    });
    expect(component.mensagem()).toBe('Funcionário cadastrado com sucesso!');
    expect(component.nome()).toBe('');
    expect(component.email()).toBe('');
    expect(component.cpf()).toBe('');
    expect(component.setor()).toBe('');
    expect(component.cargo()).toBe('');
    expect(component.endereco()).toBe('');
  });
});

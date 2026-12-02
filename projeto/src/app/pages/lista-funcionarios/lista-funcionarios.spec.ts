import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FuncionarioService } from '../../services/funcionario.service';
import { ListaFuncionarios } from './lista-funcionarios';

describe('ListaFuncionarios', () => {
  let component: ListaFuncionarios;
  let fixture: ComponentFixture<ListaFuncionarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaFuncionarios],
      providers: [
        {
          provide: FuncionarioService,
          useValue: {
            listar: () =>
              of([
                {
                  id: 1,
                  nome: 'Ana',
                  email: 'ana@example.com',
                  cpf: '123',
                  setor: 'TI',
                  cargo: 'Analista',
                  endereco: 'Rua A',
                },
              ]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaFuncionarios);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render every employee field from the signal list', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(component.funcionarios()).toHaveLength(1);
    for (const value of ['Ana', 'ana@example.com', '123', 'TI', 'Analista', 'Rua A']) {
      expect(compiled.textContent).toContain(value);
    }
  });
});

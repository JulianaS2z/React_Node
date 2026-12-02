import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Funcionario } from '../models/funcionario';
import { FuncionarioService } from './funcionario.service';

describe('FuncionarioService', () => {
  let service: FuncionarioService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(FuncionarioService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should list employees with GET', () => {
    service.listar().subscribe();

    const request = httpTestingController.expectOne('http://localhost:8080/funcionarios');

    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('should create an employee with POST', () => {
    const funcionario: Funcionario = {
      nome: 'Ana',
      email: 'ana@example.com',
      cpf: '123',
      setor: 'TI',
      cargo: 'Analista',
      endereco: 'Rua A',
    };

    service.cadastrar(funcionario).subscribe();

    const request = httpTestingController.expectOne('http://localhost:8080/funcionarios');

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(funcionario);
    request.flush(funcionario);
  });
});

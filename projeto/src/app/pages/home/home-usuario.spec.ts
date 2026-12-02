import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { UsuarioService } from '../../services/usuario.service';
import { AdicionarUsuario } from './home-usuario';

describe('AdicionarUsuario', () => {
  let component: AdicionarUsuario;
  let fixture: ComponentFixture<AdicionarUsuario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdicionarUsuario],
      providers: [
        {
          provide: UsuarioService,
          useValue: {
            listar: () => of([{ id: 1, nome: 'Ana', email: 'ana@example.com', telefone: '123' }]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AdicionarUsuario);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load user details and render only the list', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(component.usuarios()).toEqual([
      { id: 1, nome: 'Ana', email: 'ana@example.com', telefone: '123' },
    ]);
    expect(compiled.textContent).toContain('ana@example.com');
    expect(compiled.textContent).toContain('123');
    expect(compiled.querySelector('form')).toBeNull();
    expect(compiled.querySelector('button')).toBeNull();
  });
});

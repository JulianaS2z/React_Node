package com.example.api.controller;

import com.example.api.entity.FuncionarioEntity;
import com.example.api.service.FuncionarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/funcionarios")
@CrossOrigin(origins = "http://localhost:4200")
public class FuncionarioController {

    @Autowired
    private FuncionarioService funcionarioService;

    // GET - Listar todos os funcionários
    @GetMapping
    public ResponseEntity<List<FuncionarioEntity>> listarTodos() {
        return ResponseEntity.ok(funcionarioService.listarTodos());
    }

    // GET - Buscar funcionário por CPF
    @GetMapping("/{cpf}")
    public ResponseEntity<FuncionarioEntity> buscarPorCpf(@PathVariable String cpf) {
        return funcionarioService.buscarPorCpf(cpf)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST - Cadastrar novo funcionário
    @PostMapping
    public ResponseEntity<FuncionarioEntity> cadastrar(@RequestBody FuncionarioEntity funcionario) {
        FuncionarioEntity novoFuncionario = funcionarioService.salvar(funcionario);
        return ResponseEntity.status(HttpStatus.CREATED).body(novoFuncionario);
    }
}

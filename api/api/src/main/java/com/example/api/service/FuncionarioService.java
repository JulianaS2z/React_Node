package com.example.api.service;

import com.example.api.entity.FuncionarioEntity;
import com.example.api.repository.FuncionarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FuncionarioService {

    @Autowired
    private FuncionarioRepository funcionarioRepository;

    public List<FuncionarioEntity> listarTodos() {
        return funcionarioRepository.findAll();
    }

    public Optional<FuncionarioEntity> buscarPorCpf(String cpf) {
        return funcionarioRepository.findByCpf(cpf);
    }

    public FuncionarioEntity salvar(FuncionarioEntity funcionario) {
        if (funcionarioRepository.findByCpf(funcionario.getCpf()).isPresent()) {
            throw new RuntimeException("Já existe um funcionário cadastrado com este CPF.");
        }
        return funcionarioRepository.save(funcionario);
    }
}

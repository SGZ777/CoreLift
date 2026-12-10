package com.senai.corelift.controller;

import com.senai.corelift.entity.StatusEquipamento;
import com.senai.corelift.repository.StatusEquipamentoRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin("*")
@RestController
@RequestMapping("/status-equipamento")
public class StatusEquipamentoController {

    private final StatusEquipamentoRepository statusEquipamentoRepository;

    public StatusEquipamentoController(StatusEquipamentoRepository statusEquipamentoRepository) {
        this.statusEquipamentoRepository = statusEquipamentoRepository;
    }

    @GetMapping
    public ResponseEntity<List<StatusEquipamento>> listar() {
        return ResponseEntity.status(HttpStatus.OK).body(statusEquipamentoRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<StatusEquipamento> buscarPorId(@PathVariable Integer id) {
        Optional<StatusEquipamento> status = statusEquipamentoRepository.findById(id);
        if (status.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(status.get());
    }

    @PostMapping
    public ResponseEntity<StatusEquipamento> criar(@RequestBody StatusEquipamento status) {
        status.setIdStatus(null);
        StatusEquipamento salvo = statusEquipamentoRepository.save(status);
        return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<StatusEquipamento> atualizar(@PathVariable Integer id,
                                                       @RequestBody StatusEquipamento dados) {
        Optional<StatusEquipamento> existente = statusEquipamentoRepository.findById(id);
        if (existente.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        StatusEquipamento status = existente.get();
        status.setStSeveridade(dados.getStSeveridade());
        return ResponseEntity.status(HttpStatus.OK).body(statusEquipamentoRepository.save(status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable Integer id) {
        if (!statusEquipamentoRepository.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
            statusEquipamentoRepository.deleteById(id);
            return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}

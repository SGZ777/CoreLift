package com.senai.corelift.controller;

import com.senai.corelift.entity.TipoEquipamento;
import com.senai.corelift.repository.TipoEquipamentoRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin("*")
@RestController
@RequestMapping("/tipos-equipamento")
public class TipoEquipamentoController {

    private final TipoEquipamentoRepository tipoEquipamentoRepository;

    public TipoEquipamentoController(TipoEquipamentoRepository tipoEquipamentoRepository) {
        this.tipoEquipamentoRepository = tipoEquipamentoRepository;
    }

    @GetMapping
    public ResponseEntity<List<TipoEquipamento>> listar() {
        return ResponseEntity.status(HttpStatus.OK).body(tipoEquipamentoRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TipoEquipamento> buscarPorId(@PathVariable Integer id) {
        Optional<TipoEquipamento> tipo = tipoEquipamentoRepository.findById(id);
        if (tipo.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(tipo.get());
    }

    @PostMapping
    public ResponseEntity<TipoEquipamento> criar(@RequestBody TipoEquipamento tipo) {
        tipo.setIdTipo(null);
        TipoEquipamento salvo = tipoEquipamentoRepository.save(tipo);
        return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TipoEquipamento> atualizar(@PathVariable Integer id,
                                                     @RequestBody TipoEquipamento dados) {
        Optional<TipoEquipamento> existente = tipoEquipamentoRepository.findById(id);
        if (existente.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        TipoEquipamento tipo = existente.get();
        tipo.setNomeTipo(dados.getNomeTipo());
        return ResponseEntity.status(HttpStatus.OK).body(tipoEquipamentoRepository.save(tipo));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable Integer id) {
        if (!tipoEquipamentoRepository.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
            tipoEquipamentoRepository.deleteById(id);
            return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}

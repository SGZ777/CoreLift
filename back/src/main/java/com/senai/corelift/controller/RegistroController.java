package com.senai.corelift.controller;

import com.senai.corelift.entity.Registro;
import com.senai.corelift.entity.StatusEquipamento;
import com.senai.corelift.entity.TipoEquipamento;
import com.senai.corelift.repository.RegistroRepository;
import com.senai.corelift.repository.StatusEquipamentoRepository;
import com.senai.corelift.repository.TipoEquipamentoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin("*")
@RestController
@RequestMapping("/registros")
public class RegistroController {

    private final RegistroRepository registroRepository;
    private final TipoEquipamentoRepository tipoEquipamentoRepository;
    private final StatusEquipamentoRepository statusEquipamentoRepository;

    public RegistroController(RegistroRepository registroRepository,
                              TipoEquipamentoRepository tipoEquipamentoRepository,
                              StatusEquipamentoRepository statusEquipamentoRepository) {
        this.registroRepository = registroRepository;
        this.tipoEquipamentoRepository = tipoEquipamentoRepository;
        this.statusEquipamentoRepository = statusEquipamentoRepository;
    }

    @GetMapping
    public ResponseEntity<List<Registro>> listar() {
        return ResponseEntity.status(HttpStatus.OK).body(registroRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Registro> buscarPorId(@PathVariable String id) {
        Optional<Registro> registro = registroRepository.findById(id);
        if (registro.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(registro.get());
    }

    @PostMapping
    public ResponseEntity<Registro> criar(@RequestBody Registro registro) {
        // o id e informado por quem envia o registro
        if (registro.getRegId() == null || registro.getRegId().isBlank()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
        if (registroRepository.existsById(registro.getRegId())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
        Optional<TipoEquipamento> tipo = buscarTipo(registro);
        Optional<StatusEquipamento> status = buscarStatus(registro);
        if (tipo.isEmpty() || status.isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
        registro.setRegTipo(tipo.get());
        registro.setRegStatus(status.get());
        return ResponseEntity.status(HttpStatus.CREATED).body(registroRepository.save(registro));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Registro> atualizar(@PathVariable String id, @RequestBody Registro dados) {
        Optional<Registro> existente = registroRepository.findById(id);
        if (existente.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        Optional<TipoEquipamento> tipo = buscarTipo(dados);
        Optional<StatusEquipamento> status = buscarStatus(dados);
        if (tipo.isEmpty() || status.isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
        Registro registro = existente.get();
        registro.setRegDataHora(dados.getRegDataHora());
        registro.setRegTurno(dados.getRegTurno());
        registro.setRegTipo(tipo.get());
        registro.setRegStatus(status.get());
        registro.setRegEficiencia(dados.getRegEficiencia());
        registro.setRegConformidade(dados.getRegConformidade());
        registro.setRegTemperatura(dados.getRegTemperatura());
        registro.setRegVibracao(dados.getRegVibracao());
        registro.setRegRotacao(dados.getRegRotacao());
        registro.setRegCorrente(dados.getRegCorrente());
        registro.setRegHorasOperacao(dados.getRegHorasOperacao());
        registro.setRegDiasUltimaManutencao(dados.getRegDiasUltimaManutencao());
        return ResponseEntity.status(HttpStatus.OK).body(registroRepository.save(registro));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable String id) {
        if (!registroRepository.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        registroRepository.deleteById(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

    private Optional<TipoEquipamento> buscarTipo(Registro registro) {
        if (registro.getRegTipo() == null || registro.getRegTipo().getIdTipo() == null) {
            return Optional.empty();
        }
        return tipoEquipamentoRepository.findById(registro.getRegTipo().getIdTipo());
    }

    private Optional<StatusEquipamento> buscarStatus(Registro registro) {
        if (registro.getRegStatus() == null || registro.getRegStatus().getIdStatus() == null) {
            return Optional.empty();
        }
        return statusEquipamentoRepository.findById(registro.getRegStatus().getIdStatus());
    }
}

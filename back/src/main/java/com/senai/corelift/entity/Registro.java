package com.senai.corelift.entity;

import com.senai.corelift.enums.TurnoRegistro;
import com.senai.corelift.enums.TurnoRegistroConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "registro")
public class Registro {

    @Id
    @Column(name = "reg_id", length = 64)
    private String regId;

    @Column(name = "reg_data_hora")
    private LocalDateTime regDataHora;

    @Convert(converter = TurnoRegistroConverter.class)
    @Column(name = "reg_turno")
    private TurnoRegistro regTurno;

    @ManyToOne
    @JoinColumn(name = "reg_tipo")
    private TipoEquipamento regTipo;

    @ManyToOne
    @JoinColumn(name = "reg_status")
    private StatusEquipamento regStatus;

    @Column(name = "reg_eficiencia", precision = 10, scale = 2)
    private BigDecimal regEficiencia;

    @Column(name = "reg_conformidade", precision = 10, scale = 2)
    private BigDecimal regConformidade;

    @Column(name = "reg_temperatura", precision = 10, scale = 2)
    private BigDecimal regTemperatura;

    @Column(name = "reg_vibracao", precision = 10, scale = 2)
    private BigDecimal regVibracao;

    @Column(name = "reg_rotacao")
    private Integer regRotacao;

    @Column(name = "reg_corrente", precision = 10, scale = 2)
    private BigDecimal regCorrente;

    @Column(name = "reg_horas_operacao")
    private Integer regHorasOperacao;

    @Column(name = "reg_dias_ultima_manutencao")
    private Integer regDiasUltimaManutencao;

    public Registro() {
    }

    public String getRegId() {
        return regId;
    }

    public void setRegId(String regId) {
        this.regId = regId;
    }

    public LocalDateTime getRegDataHora() {
        return regDataHora;
    }

    public void setRegDataHora(LocalDateTime regDataHora) {
        this.regDataHora = regDataHora;
    }

    public TurnoRegistro getRegTurno() {
        return regTurno;
    }

    public void setRegTurno(TurnoRegistro regTurno) {
        this.regTurno = regTurno;
    }

    public TipoEquipamento getRegTipo() {
        return regTipo;
    }

    public void setRegTipo(TipoEquipamento regTipo) {
        this.regTipo = regTipo;
    }

    public StatusEquipamento getRegStatus() {
        return regStatus;
    }

    public void setRegStatus(StatusEquipamento regStatus) {
        this.regStatus = regStatus;
    }

    public BigDecimal getRegEficiencia() {
        return regEficiencia;
    }

    public void setRegEficiencia(BigDecimal regEficiencia) {
        this.regEficiencia = regEficiencia;
    }

    public BigDecimal getRegConformidade() {
        return regConformidade;
    }

    public void setRegConformidade(BigDecimal regConformidade) {
        this.regConformidade = regConformidade;
    }

    public BigDecimal getRegTemperatura() {
        return regTemperatura;
    }

    public void setRegTemperatura(BigDecimal regTemperatura) {
        this.regTemperatura = regTemperatura;
    }

    public BigDecimal getRegVibracao() {
        return regVibracao;
    }

    public void setRegVibracao(BigDecimal regVibracao) {
        this.regVibracao = regVibracao;
    }

    public Integer getRegRotacao() {
        return regRotacao;
    }

    public void setRegRotacao(Integer regRotacao) {
        this.regRotacao = regRotacao;
    }

    public BigDecimal getRegCorrente() {
        return regCorrente;
    }

    public void setRegCorrente(BigDecimal regCorrente) {
        this.regCorrente = regCorrente;
    }

    public Integer getRegHorasOperacao() {
        return regHorasOperacao;
    }

    public void setRegHorasOperacao(Integer regHorasOperacao) {
        this.regHorasOperacao = regHorasOperacao;
    }

    public Integer getRegDiasUltimaManutencao() {
        return regDiasUltimaManutencao;
    }

    public void setRegDiasUltimaManutencao(Integer regDiasUltimaManutencao) {
        this.regDiasUltimaManutencao = regDiasUltimaManutencao;
    }
}

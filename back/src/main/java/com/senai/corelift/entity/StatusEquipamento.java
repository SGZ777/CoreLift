package com.senai.corelift.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "status_equipamento")
public class StatusEquipamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_status")
    private Integer idStatus;

    @Column(name = "st_severidade", length = 64)
    private String stSeveridade;

    public StatusEquipamento() {
    }

    public Integer getIdStatus() {
        return idStatus;
    }

    public void setIdStatus(Integer idStatus) {
        this.idStatus = idStatus;
    }

    public String getStSeveridade() {
        return stSeveridade;
    }

    public void setStSeveridade(String stSeveridade) {
        this.stSeveridade = stSeveridade;
    }
}

package com.senai.corelift.enums;

public enum TurnoRegistro {
    MANHA("Manhã"),
    TARDE("Tarde"),
    NOITE("Noite");

    private final String descricao;

    TurnoRegistro(String descricao) {
        this.descricao = descricao;
    }

    public String getDescricao() {
        return descricao;
    }

    public static TurnoRegistro fromDescricao(String descricao) {
        for (TurnoRegistro turno : values()) {
            if (turno.descricao.equals(descricao)) {
                return turno;
            }
        }
        throw new IllegalArgumentException("Turno invalido: " + descricao);
    }
}

package com.senai.corelift.enums;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/**
 * Converte o enum Java para o valor do ENUM do MySQL ('Manhã', 'Tarde', 'Noite').
 */
@Converter
public class TurnoRegistroConverter implements AttributeConverter<TurnoRegistro, String> {

    @Override
    public String convertToDatabaseColumn(TurnoRegistro turno) {
        return turno == null ? null : turno.getDescricao();
    }

    @Override
    public TurnoRegistro convertToEntityAttribute(String valor) {
        return valor == null ? null : TurnoRegistro.fromDescricao(valor);
    }
}

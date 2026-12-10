package com.senai.corelift.repository;

import com.senai.corelift.entity.StatusEquipamento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StatusEquipamentoRepository extends JpaRepository<StatusEquipamento, Integer> {
}

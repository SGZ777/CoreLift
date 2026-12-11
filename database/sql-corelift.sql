use corelift;

CREATE TABLE registro (
	reg_id VARCHAR(64),
    reg_data_hora DATETIME,
    reg_turno ENUM('Manhã','Tarde','Noite'),
    reg_tipo INT,
    reg_status INT,
    reg_eficiencia DECIMAL(10,2),
    reg_conformidade DECIMAL(10,2),
    reg_temperatura DECIMAL(10,2),
    reg_vibracao DECIMAL(10,2),
    reg_rotacao INT,
    reg_corrente DECIMAL(10,2),
    reg_horas_operacao INT,
    reg_dias_ultima_manutencao INT,
    
    CONSTRAINT fk_tipo_equipamento
		FOREIGN KEY (reg_tipo)
        REFERENCES tipo_equipamento(id_tipo),
	
    CONSTRAINT fk_status_equipamento
		FOREIGN KEY (reg_status)
        REFERENCES status_equipamento(id_status)
);

CREATE TABLE tipo_equipamento (
	id_tipo INT PRIMARY KEY AUTO_INCREMENT NOT NULL UNIQUE,
    nome_tipo VARCHAR(64)
);

CREATE TABLE status_equipamento (
	id_status INT PRIMARY KEY AUTO_INCREMENT NOT NULL UNIQUE,
    st_severidade VARCHAR(64)
);

-- Tabela utilizada apenas para carregar os dados do csv, não utilizada no resultado final
CREATE TABLE staging_corelift (
    id_registro VARCHAR(20),
    data_hora VARCHAR(30),
    tipo_equipamento VARCHAR(100),
    turno VARCHAR(20),
    status_elevador VARCHAR(30),
    temperatura_c VARCHAR(30),
    vibracao_mm_s VARCHAR(30),
    rotacao_rpm VARCHAR(30),
    corrente_eletrica_a VARCHAR(30),
    horas_operacao VARCHAR(30),
    dias_ultima_manutencao VARCHAR(30),
    eficiencia_operacional_pct VARCHAR(30),
    conformidade_pct VARCHAR(30)
);

SET GLOBAL local_infile = 1;

SHOW GLOBAL VARIABLES LIKE 'local_infile';

LOAD DATA LOCAL INFILE
'C:/Users/Jezza/Downloads/13_corelift_elevadores_automotivos_tratado.csv'
INTO TABLE staging_corelift
CHARACTER SET utf8mb4
FIELDS TERMINATED BY ','
OPTIONALLY ENCLOSED BY '"'
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(
    id_registro,
    data_hora,
    tipo_equipamento,
    turno,
    status_elevador,
    temperatura_c,
    vibracao_mm_s,
    rotacao_rpm,
    corrente_eletrica_a,
    horas_operacao,
    dias_ultima_manutencao,
    eficiencia_operacional_pct,
    conformidade_pct
);

INSERT INTO registro (
	reg_id,
    reg_data_hora,
    reg_turno,
    reg_tipo,
    reg_status,
    reg_eficiencia,
    reg_conformidade,
    reg_temperatura,
    reg_vibracao,
    reg_rotacao,
    reg_corrente,
    reg_horas_operacao,
    reg_dias_ultima_manutencao
)

SELECT
	s.id_registro,
	STR_TO_DATE(s.data_hora, '%Y-%m-%d %H:%i:%s'),
    s.turno,
    t.id_tipo,
    st.id_status,
    CAST(s.eficiencia_operacional_pct AS DECIMAL(5,2)),
    CAST(s.conformidade_pct AS DECIMAL(5,2)),
    CAST(s.temperatura_c AS DECIMAL(6,2)),
    CAST(s.vibracao_mm_s AS DECIMAL(6,2)),
    CAST(s.rotacao_rpm AS DECIMAL(8,1)),
    CAST(s.corrente_eletrica_a AS DECIMAL(6,2)),
    CAST(s.horas_operacao AS UNSIGNED),
    CAST(s.dias_ultima_manutencao AS UNSIGNED)

FROM staging_corelift AS s

INNER JOIN tipo_equipamento as t
	ON s.tipo_equipamento = t.nome_tipo
    
INNER JOIN status_equipamento AS st
	ON s.status_elevador = st.st_severidade;
    
SELECT * FROM registro ORDER BY reg_id LIMIT 20;

SELECT
	r.reg_id,
    t.nome_tipo,
    st.st_severidade
FROM registro AS r
INNER JOIN tipo_equipamento AS t
	ON r.reg_tipo = t.id_tipo
INNER JOIN status_equipamento AS st
	ON r.reg_status = st.id_status
ORDER BY reg_id ASC
LIMIT 20;

SELECT * FROM staging_corelift;

INSERT INTO tipo_equipamento (nome_tipo)
VALUES
    ('Elevador Hidráulico'),
    ('Elevador Tesoura'),
    ('Elevador Eletromecânico');
    
INSERT INTO status_equipamento (st_severidade)
VALUES
    ('Normal'),
    ('Atencao'),
    ('Critico');

SELECT
    s.id_registro,
    s.tipo_equipamento,
    s.status_elevador
FROM staging_corelift AS s

LEFT JOIN Tipo_Equipamento AS t
    ON s.tipo_equipamento = t.nome_tipo

LEFT JOIN Status_equipamento AS st
    ON s.status_elevador = st.st_severidade

WHERE t.id_tipo IS NULL
   OR st.id_status IS NULL;
   
CREATE TABLE usuario (
	id_usuario int primary key not null auto_increment,
    email varchar(128) not null,
    nome varchar(128) not null
);
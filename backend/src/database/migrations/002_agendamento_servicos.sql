-- Etapa 2: vários procedimentos por agendamento + serviços ativos/inativos
-- Idempotente: pode ser executada mais de uma vez com segurança.

-- 1. Serviços podem ser inativados (somem da tela de agendamento do cliente)
ALTER TABLE servicos ADD COLUMN IF NOT EXISTS ativo BOOLEAN NOT NULL DEFAULT TRUE;

-- 2. Duração total do atendimento (soma dos procedimentos) — usada para bloquear a agenda
ALTER TABLE agendamentos ADD COLUMN IF NOT EXISTS duracao_total_minutos INTEGER;

-- 3. Tabela de ligação agendamento <-> serviços
--    preco/duracao são copiados no momento do agendamento (histórico não muda se o serviço mudar)
--    agendamentos.servico_id continua existindo como "serviço principal" (compatibilidade)
CREATE TABLE IF NOT EXISTS agendamento_servicos (
    agendamento_id UUID NOT NULL REFERENCES agendamentos(id) ON DELETE CASCADE,
    servico_id UUID NOT NULL REFERENCES servicos(id) ON DELETE CASCADE,
    preco DECIMAL(10, 2) NOT NULL,
    duracao_minutos INTEGER NOT NULL,
    PRIMARY KEY (agendamento_id, servico_id)
);

CREATE INDEX IF NOT EXISTS idx_agendamentos_profissional_data ON agendamentos (profissional_id, data_hora);
CREATE INDEX IF NOT EXISTS idx_agendamentos_cliente ON agendamentos (cliente_id);

-- 4. Agendamentos antigos (1 serviço) ganham sua linha na tabela de ligação
INSERT INTO agendamento_servicos (agendamento_id, servico_id, preco, duracao_minutos)
SELECT a.id, s.id, s.preco, s.duracao_minutos
FROM agendamentos a
JOIN servicos s ON s.id = a.servico_id
ON CONFLICT DO NOTHING;

UPDATE agendamentos a
SET duracao_total_minutos = s.duracao_minutos
FROM servicos s
WHERE s.id = a.servico_id AND a.duracao_total_minutos IS NULL;

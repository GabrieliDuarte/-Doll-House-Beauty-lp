-- Etapa 3: painel administrativo
-- Idempotente: pode ser executada mais de uma vez com segurança.

-- 1. Produtos do estoque podem ser inativados
ALTER TABLE estoque ADD COLUMN IF NOT EXISTS ativo BOOLEAN NOT NULL DEFAULT TRUE;

-- 2. Comanda gerada ao concluir um agendamento (no máximo uma por agendamento)
ALTER TABLE comandas
    ADD COLUMN IF NOT EXISTS agendamento_id UUID UNIQUE REFERENCES agendamentos(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_comandas_status_criado ON comandas (status, criado_em);

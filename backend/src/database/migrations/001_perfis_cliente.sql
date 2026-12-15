-- Etapa 1: perfil "cliente" com login próprio
-- Idempotente: pode ser executada mais de uma vez com segurança.

-- 1. Permite o cargo "cliente" na tabela de usuários
ALTER TABLE usuarios DROP CONSTRAINT IF EXISTS usuarios_cargo_check;
ALTER TABLE usuarios
    ADD CONSTRAINT usuarios_cargo_check
    CHECK (cargo IN ('admin', 'recepcionista', 'profissional', 'cliente'));

-- 2. Permite ativar/inativar usuários (usuários inativos não fazem login)
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS ativo BOOLEAN NOT NULL DEFAULT TRUE;

-- 3. Liga a ficha do cliente ao seu login (agendamentos, comandas e anamnese
--    continuam apontando para clientes.id)
ALTER TABLE clientes
    ADD COLUMN IF NOT EXISTS usuario_id UUID UNIQUE REFERENCES usuarios(id) ON DELETE SET NULL;

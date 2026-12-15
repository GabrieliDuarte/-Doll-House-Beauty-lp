// Tipagem mínima do driver "pg" (só o que usamos em database/knex.ts).
// Se instalar @types/pg no futuro, este arquivo pode ser removido.
declare module "pg" {
    export const types: {
        setTypeParser(oid: number, parse: (valor: string) => unknown): void
    }
}

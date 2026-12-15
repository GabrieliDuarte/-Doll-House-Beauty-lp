declare module "pg" {
    export const types: {
        setTypeParser(oid: number, parse: (valor: string) => unknown): void
    }
}

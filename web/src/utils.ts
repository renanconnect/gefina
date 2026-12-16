import { InvoiceStatus } from "./types/invoiceType.ts";

export function statusLabel(status: InvoiceStatus): string {
    return status === "paid" ? "Pago" : "Pendente";
}
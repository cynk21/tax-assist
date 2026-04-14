import { Invoice } from "../types";

export function generateDatevCsv(invoices: Invoice[]): string {
  const header = `EXTF;700;21;Buchungsstapel;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;`;
  
  const columns = [
    "Umsatz", 
    "Soll/Haben-Kennzeichen", 
    "WKZ", 
    "Konto", 
    "Gegenkonto", 
    "BU-Schlüssel", 
    "Belegdatum", 
    "Belegfeld 1", 
    "Belegfeld 2",
    "Buchungstext"
  ].join(";");

  const rows = invoices.map(inv => {
    const umsatz = inv.total_amount.toFixed(2).replace('.', ',');
    const datum = inv.date.replace(/-/g, '').slice(0, 8);
    const dateFormatted = `${datum.slice(6, 8)}${datum.slice(4, 6)}`; 
    
    const konto = inv.skr_account;
    const gegenkonto = "1200"; 
    const buSchluessel = inv.tax_rate === 19 ? "3" : (inv.tax_rate === 7 ? "2" : "");

    return [
      umsatz,
      "H",
      "EUR",
      konto,
      gegenkonto,
      buSchluessel,
      dateFormatted,
      "", 
      inv.image_url || "", // Belegfeld 2 contains the link
      inv.vendor_name
    ].join(";");
  });

  return [header, columns, ...rows].join("\n");
}

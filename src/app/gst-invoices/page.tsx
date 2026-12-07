import ModulePlaceholder from "@/components/ModulePlaceholder";
export default function Page() {
  return <ModulePlaceholder title="GST Invoices" phase={2} features={["Place of supply and SAC/HSN", "Same-state CGST+SGST, interstate IGST", "Round-off and amount in words", "Printable tax invoice"]} />;
}

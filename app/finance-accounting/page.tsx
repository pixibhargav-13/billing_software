import {
  Calculator,
  BookOpen,
  ReceiptText,
  Wallet,
  ListChecks,
  Banknote,
  BarChart3,
} from "lucide-react";
import ServicePage from "@/components/ServicePage";

export const metadata = {
  title: "Finance & Accounting Outsourcing — Acuentra",
  description:
    "Outsourced bookkeeping, accounts payable and receivable, reconciliations, payroll administration and monthly MIS reporting for small and medium-sized businesses.",
};

export default function FinanceAccountingPage() {
  return (
    <ServicePage
      icon={Calculator}
      eyebrow="Finance & Accounting Outsourcing"
      title={
        <>
          Clean books. On-time reports.{" "}
          <span className="text-brand-600">Without a full finance team.</span>
        </>
      }
      subtitle="Our finance operations team handles the day-to-day bookkeeping and finance administration that growing businesses struggle to keep up with — so you always know where the numbers stand."
      highlights={[
        "Bookkeeping and transaction recording",
        "Accounts payable and accounts receivable support",
        "Bank and ledger reconciliations",
        "Expense and payroll administration support",
        "Monthly MIS reports and budget-vs-actual",
      ]}
      overview={{
        heading: "The finance back office, handled.",
        body: "We record transactions, process invoices, chase receivables, reconcile accounts and compile monthly management reports inside your accounting system — following documented procedures with a second-person review on every close.",
        points: [
          "Works inside your accounting software and approval rules",
          "Maker-checker review before anything is finalised",
          "Monthly MIS pack your leadership can act on",
          "Scoped by transaction volume, not vague hours",
        ],
      }}
      features={[
        {
          icon: BookOpen,
          title: "Bookkeeping",
          body: "Accurate, timely transaction recording and categorisation, so your ledgers are always current.",
        },
        {
          icon: ReceiptText,
          title: "Accounts payable",
          body: "Invoice processing, vendor records and reconciliation support — paid on time, within your approvals.",
        },
        {
          icon: Wallet,
          title: "Accounts receivable",
          body: "Invoicing administration, receivables tracking and polite, persistent follow-up support.",
        },
        {
          icon: ListChecks,
          title: "Reconciliations",
          body: "Bank and ledger reconciliation support with exceptions flagged and explained.",
        },
        {
          icon: Banknote,
          title: "Expense & payroll admin",
          body: "Expense administration, financial documentation, payroll data preparation and payroll administration support.",
        },
        {
          icon: BarChart3,
          title: "MIS & analysis",
          body: "Monthly management reports, financial data compilation, budget-versus-actual and cost analysis.",
        },
      ]}
      engagement={[
        "Monthly retainer based on agreed scope and volume",
        "Per-transaction pricing in volume bands",
        "Dedicated finance resource for larger workloads",
      ]}
      tools="Xero, QuickBooks Online, or the accounting system you already use — with permissions set by you."
      note="We provide bookkeeping and finance-administration support. Statutory accounts, tax filings, audit and other regulated work are carried out by qualified, licensed professionals — your own accountant or a partner firm — never by us alone."
      cta={{
        title: "Behind on the books?",
        body: "Tell us your monthly transaction volume and tools — we'll scope a clear, fixed monthly service.",
      }}
    />
  );
}

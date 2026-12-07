# Aurenza Academy ERP

Database-free business management app (Next.js 14 App Router, TypeScript, Tailwind CSS). All data is stored in the browser (localStorage for records, IndexedDB for the logo and files). No environment variables or external services are needed.

## Status: Phase 1 of 4 (foundation)

Working now:
- App shell: sidebar, top bar, module search, mobile drawer, toasts, confirmation dialogs.
- **Company Settings**: all company, address, tax, bank, document footer and terms fields with validation hints (GSTIN, PAN, IFSC, email, PIN), logo upload/replace/reset with width, position and offset.
- **Document numbering**: `AUR/QTN/2026-27/0001` style for Quotation, Proforma, GST Invoice, PO, Vendor Bill, Receipt, Voucher. Indian financial year (April-March). Issued numbers are recorded and never issued twice.
- **A4 preview, Print and PDF download** (shared by all future documents), using the brand letterhead.
- **Data Backup**: JSON export, validated import/restore, clear-all (type DELETE), backup reminder banner.
- Local roles (Admin, Accountant, Approver, Viewer).

Not built yet (pages show a clearly labelled "Scheduled for Phase N" screen):
- Phase 2: Clients, Quotations, Proforma, GST Invoices, Payments Received.
- Phase 3: Vendors, Purchase Orders, Vendor Bills, Payments Made.
- Phase 4: Approvals, Tax Management, Reports, full Dashboard, email/WhatsApp share.

## Run locally
```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New > Project**, import the repository.
3. Framework preset: Next.js (auto-detected). No environment variables. Click **Deploy**.
(Or run `npx vercel` from this folder.)

## Important limitations
- Data is local to one browser on one device. Clearing browser data, private windows, or other browsers/devices lose or do not see it. Take JSON backups.
- Roles are a local convenience and are **not** secure authentication; anyone using the browser can switch role.
- PDFs are rendered from the preview as an image. Long documents are split across pages by position, so a row can straddle a page break; this will be improved with the document modules.
- Default SAC 999293 is only a pre-filled suggestion; confirm tax codes and rates with your tax advisor.
- Tax screens are for internal tracking, not government filing.

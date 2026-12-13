# Shree Cement C&F Portal — Angular Frontend

A responsive Angular 19 standalone frontend prototype based on the supplied Shree Cement / Bangur Cement Figma screenshots.

## Included screens
- Overview dashboard
- MIGO (table, initiate MIGO modal, inward quantity allocation)
- Order Fulfilment (Pending / In Progress / Document Flow tabs and order detail modal)
- Invoice Management (generated invoice list and details correction modal)
- E-Way Bill Management (list and 24-hour extension form)
- Intra-Warehouse Movement (in-progress PO list, create PO and billing/shipment detail flow)
- Inventory / Physical Inventory Reconciliation (audit history, warehouse selection, product-by-product physical quantity entry, variance and reason, post confirmation, record view)
- Visibility: MRN, Orders, Stock (Ageing / Available), Historical Billing
- Search, sample filters, CSV report downloads, pagination controls, responsive navigation and toast feedback

## Run locally
Requirements: Node.js 18.19+ or 20.11+.

```bash
npm install
npm start
```
Open http://localhost:4200.

## Notes
- This is a frontend-only prototype. All rows are local sample data; no SAP, ERP, OCC, transport, invoice, E-Way Bill, authentication or real warehouse APIs are connected.
- Demo actions update the UI and show confirmation messages. Replace the sample arrays and handlers in `src/app/app.component.ts` with your backend service calls when API contracts are available.
- Branding, labels, table columns and modal flows are based on the supplied screenshots. Some small text in the reference screenshots is not readable at their original upload resolution, so the sample values are representative.

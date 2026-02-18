import { Material, QuoteStatus, Client, Quotation, BankDetail } from './types';

export const VAT_RATE = 18;
export const DEFAULT_ADVANCE_RATE = 60;
export const COMPANY_NAME = "INNOVISTA METAL FABRICONIX (PVT) LTD.";
export const COMPANY_REG = "PV 00326118";
export const COMPANY_ADDRESS = "No.50/B, Vishaka place, Elapitiwela, Ragama - 11010";
export const COMPANY_CONTACTS = "+94 077 168 4620 / +94 76 081 8098 / +94 071 638 5608 / +94 76 059 4620";
export const COMPANY_EMAIL = "innovistametal@gmail.com";
export const COMPANY_WEBSITE = "www.innovistametalfabriconix.com";

export const INITIAL_BANK_DETAILS: BankDetail[] = [
  {
    id: 'b1',
    bankName: "Seylan Bank PLC",
    branchName: "Ragama Branch",
    accountName: "INNOVISTA METAL FABRICONIX (PVT) LTD",
    accountNumber: "0810-35438833-001"
  }
];

// Default legacy strings for fallback
export const COMPANY_BANK_NAME = INITIAL_BANK_DETAILS[0].bankName;
export const COMPANY_ACCOUNT_NUMBER = INITIAL_BANK_DETAILS[0].accountNumber;

export const WORLD_UNITS = [
  // Count
  "Nos", "Pcs", "Set", "Pair", "Unit", "Doz", "Box", "Pkt", "Roll", "Bundle",
  // Length
  "mm", "cm", "m", "km", "in", "ft", "yd", "mi",
  // Area
  "sqft", "sqm", "sqin", "sqyd", "acre", "hectare",
  // Volume
  "cuft", "m3", "ml", "L", "gal", "oz",
  // Weight
  "mg", "g", "kg", "t", "lb", "ton",
  // Time/Service
  "Hr", "Day", "Week", "Month", "Job", "Trip", "Load", "Man-day", "Ls (Lump Sum)"
];

export const DEFAULT_CONTRACT_TERMS = `1.1 Details of parties
1.1.1 The purchaser is the entity named in the project details.
1.1.2 The bidder is INNOVISTA METAL FABRICONIX (PVT) LTD.

1.2 Terms & Conditions
1.2.1 Offer and Validity: Prices valid for fifteen (15) days from the date of issuance.
1.2.2 Scope of work: Includes supply, fabrication, delivery, installation, testing, and commissioning for aluminium and steel works as itemized in the BOQ.
1.2.3 Programme and duration: Estimated completion is 10-14 working days from written Notice to Commence and receipt of advance payment.
1.2.4 Price, rates, and currency: Unit rates are firm for the validity period. Currency is LKR.
1.2.5 Measurement and variations: Final measurement follows SLS 573 standards.
1.2.6 Payment terms: 60% advance at Order Confirmation, 20% at 50% progress, and balance at completion.
1.2.7 Title, risk, delivery: Risk remains with Contractor until installation. Title passes to Purchaser only upon final payment settlement.
1.2.8 Health & Safety: Contractor complies with the Factories Ordinance of Sri Lanka.
1.2.9 Warranty: Six-month Defects Liability Period applies for workmanship and installation faults.`;

export const DEFAULT_AGREEMENT_BODY = `THIS AGREEMENT is made on this ______ day of ____________, 202X, by and between INNOVISTA METAL FABRICONIX (PVT) LTD (The Contractor) and the entity specified in the Project Reference (The Client).

1. SCOPE OF SERVICES: The Contractor agrees to provide materials, labor, and installation services for the project as detailed in the attached Bill of Quantities (BOQ).

2. CONTRACT SUM: The total sum for the performance of the project is as stated in the BOQ, inclusive of applicable taxes and mobilization advances.

3. PERFORMANCE PERIOD: The project execution shall strictly follow the Section 3.0 Execution Schedule annexed to this dossier.

4. ACCEPTANCE: By signing this document, the Client acknowledges receipt of the full dossier, accepts the technical specifications provided, and authorizes commencement upon receipt of advance funds.`;

export const INITIAL_MATERIALS: Material[] = [
  { id: '1', name: 'Alu 101 Profile', unit: 'ft', costPerUnit: 450, category: 'Aluminum' },
  { id: '2', name: '5mm Clear Glass', unit: 'sqft', costPerUnit: 380, category: 'Glass' },
];

export const MOCK_CLIENTS: Client[] = [
  { id: 'c1', name: 'MR ZAM Holdings (PVT) Ltd.', phone: '071 124 2977', email: 'info@zamholdings.lk', address: 'Thudalla, Ja-Ela Sri Lanka.' },
];

export const MOCK_QUOTES: Quotation[] = [];
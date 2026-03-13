import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, CheckCircle2, ChevronRight, ChevronDown,
    PiggyBank, Building2, Lock, Briefcase, GraduationCap,
    Star, Globe, Users, FileText, Shield, AlertTriangle,
    Clock, Banknote, Phone, Home, Info, CreditCard,
    UserCheck, Eye, Zap, Plus
} from 'lucide-react';

interface Props { onBack: () => void; onStartOnboarding?: (type: string) => void; }

// ─── Account Type Definitions ────────────────────────────────────────────────
const ACCOUNT_TYPES = [
    {
        id: 'SAV-001', code: 'SAVINGS', label: 'Savings Account',
        icon: <PiggyBank size={24} />, color: 'indigo',
        tagline: 'Personal savings & interest earning',
        applicableTo: 'General Public · Individuals · Homemakers · Salaried Persons',
        features: [
            { label: 'Interest Rate', value: '2.5% – 6% p.a.' },
            { label: 'Min Balance', value: 'Zero / Standard / Premium' },
            { label: 'Debit Card', value: 'Yes' },
            { label: 'Mobile Banking', value: 'Yes' },
            { label: 'Nomination', value: 'Yes' },
        ],
        steps: [
            { n: 1, title: 'Account Purpose & Variant', desc: 'Select purpose (Personal/Salary/Emergency) and variant (Regular/Zero-Balance/Premium/Women\'s/Kids)' },
            { n: 2, title: 'Personal Details', desc: 'Full name, DOB, gender, marital status, nationality, family details' },
            { n: 3, title: 'Identity & KYC Documents', desc: 'Primary photo ID, address proof (max 3 months), passport photo' },
            { n: 4, title: 'Contact & Address', desc: 'Permanent address, correspondence address, mobile, email, WhatsApp' },
            { n: 5, title: 'Employment & Income', desc: 'Employment status, income range, source of funds' },
            { n: 6, title: 'Tax Information', desc: 'PAN/TIN, country of tax residence, FATCA/CRS declaration' },
            { n: 7, title: 'Account Services & Preferences', desc: 'Debit card variant, internet banking, cheque book, statement frequency' },
            { n: 8, title: 'Nominee Details', desc: 'Nominee name, DOB, relationship, contact, guardian (if minor)' },
            { n: 9, title: 'Compliance & AML', desc: 'PEP screening, AML declarations, sanctions auto-check, risk rating' },
            { n: 10, title: 'Initial Deposit', desc: 'Deposit amount, mode (Cash/Cheque/NEFT), source of funds' },
            { n: 11, title: 'Review, Consent & OTP', desc: 'Full summary review, declarations, digital OTP confirmation' },
            { n: 12, title: 'Account Activation', desc: 'Auto: Generate account number, KYC API, AML screening, welcome kit' },
        ],
        docs: ['2 Passport-size Photos', 'Primary Govt Photo ID', 'Address Proof (≤3 months)', 'PAN Card / Tax ID', 'Income Proof (Salary/Statement)', 'Initial Deposit'],
        special: [],
        riskNote: '🟢 LOW: Proceed | 🟡 MEDIUM: Branch Manager | 🔴 HIGH: Compliance Team + EDD',
    },
    {
        id: 'CUR-002', code: 'CURRENT', label: 'Current / Checking Account',
        icon: <Building2 size={24} />, color: 'sky',
        tagline: 'Business transactions & overdraft facility',
        applicableTo: 'Businesspersons · Traders · Professionals · High-Transaction Users',
        features: [
            { label: 'Interest on Balance', value: 'None' },
            { label: 'Transaction Limits', value: 'Unlimited' },
            { label: 'Overdraft (OD)', value: 'Available (approval req.)' },
            { label: 'Cheque Book', value: 'Yes (bulk)' },
            { label: 'Signatories', value: 'Single or Multiple' },
        ],
        steps: [
            { n: 1, title: 'Account Type & Business Confirmation', desc: 'Variant (Sole Prop / Partnership / Pvt Ltd / LLP / Trust), purpose, mode of operation (single/multiple signatories)' },
            { n: 2, title: 'Primary Applicant Personal Details', desc: 'Full name, DOB, gender, nationality, marital status' },
            { n: 3, title: 'Personal KYC + Business Documents', desc: 'Personal ID/address proof; Business registration, GST, MOA/AOA, Board Resolution' },
            { n: 4, title: 'Contact & Address', desc: 'Personal + business address, mobile, email, preferred communication' },
            { n: 5, title: 'Business Financial Information', desc: 'Annual turnover, monthly credits/debits, max transaction, international payments' },
            { n: 6, title: 'Overdraft (OD) Facility', desc: 'OD limit, purpose, collateral (FD / Property / Stocks)' },
            { n: 7, title: 'Account Services & Preferences', desc: 'Corporate portal, bulk payments, SWIFT, POS, GST integration' },
            { n: 8, title: 'Tax Information & UBO', desc: 'Business PAN/TIN, GST number, Ultimate Beneficial Owner declaration' },
            { n: 9, title: 'Additional Signatories', desc: 'Full KYC for each signatory (up to 4), signing authority level' },
            { n: 10, title: 'Compliance & AML Declarations', desc: 'PEP for all signatories/UBOs, FATF check, sanctions screening' },
            { n: 11, title: 'Initial Deposit', desc: 'Minimum balance deposit, mode, source of funds' },
            { n: 12, title: 'Review, Consent & OTP', desc: 'All signatories must review and confirm' },
            { n: 13, title: 'Account Activation', desc: 'Auto: Business KYC, UBO screening, AML for all, corporate portal activation' },
        ],
        docs: ['Photos (all signatories)', 'Primary Photo ID (all signatories)', 'Address Proof (all signatories)', 'Business Registration Certificate', 'GST Registration', 'Partnership Deed / MOA / AOA / Board Resolution', 'Latest Audited Financials', 'UBO Declaration Form', 'Initial Deposit'],
        special: ['EDD mandatory for turnover > $1M', 'SWIFT/IBAN required for international transactions'],
        riskNote: '🟢 LOW: Proceed | 🟡 MEDIUM: Branch Manager | 🔴 HIGH: EDD + Compliance',
    },
    {
        id: 'FD-003', code: 'FIXED_DEPOSIT', label: 'Fixed Deposit Account',
        icon: <Lock size={24} />, color: 'amber',
        tagline: 'Guaranteed returns on lump-sum investment',
        applicableTo: 'Individuals seeking guaranteed returns on lump-sum investment',
        features: [
            { label: 'Interest Rate', value: '4% – 8% p.a.' },
            { label: 'Tenure', value: '7 days – 10 years' },
            { label: 'Returns', value: 'Guaranteed' },
            { label: 'Loan Against FD', value: 'Up to 90%' },
            { label: 'TDS', value: 'Applicable on interest' },
        ],
        steps: [
            { n: 1, title: 'Linked Operative Account Verification', desc: 'Verify existing Savings/Current account; if none, open simultaneously' },
            { n: 2, title: 'Personal Details', desc: 'For new customers only — existing customers skip this step' },
            { n: 3, title: 'Senior Citizen Eligibility Check', desc: 'Age 60+ → +0.25–0.50% p.a.; Age 80+ → Super Senior rate' },
            { n: 4, title: 'Fixed Deposit Details', desc: 'Principal amount, tenure (7 days–10 years), interest payout (cumulative/monthly/quarterly)' },
            { n: 5, title: 'Maturity Instructions', desc: 'Auto-renew / Credit to account / Partial renewal / Issue Demand Draft' },
            { n: 6, title: 'Loan Against FD', desc: 'Enable OD up to 90% of FD principal' },
            { n: 7, title: 'TDS Declaration', desc: 'PAN collection, Form 15G/15H submission, DTAA benefit (for NRI)' },
            { n: 8, title: 'Nominee Details', desc: 'Nominee name, DOB, relationship, guardian (if minor)' },
            { n: 9, title: 'Compliance & AML Check', desc: 'PEP, FATCA, source of funds, third-party funding check' },
            { n: 10, title: 'Deposit Funding', desc: 'Debit from linked account / Cash / Cheque / NEFT' },
            { n: 11, title: 'Review, Consent & OTP', desc: 'Full FD summary: amount, tenure, rate, maturity date, TDS status' },
            { n: 12, title: 'FD Activation', desc: 'Auto: FD certificate, interest schedule, TDS registration, audit trail' },
        ],
        docs: ['Completed FD Application Form', 'Linked Account Details', 'Primary Photo ID (new customers)', 'Address Proof (new customers)', 'PAN Card / Tax ID', 'Form 15G / 15H (if applicable)', 'Tax Residency Certificate / TRC (NRI DTAA)', 'Source of Funds Declaration'],
        special: ['Must be linked to an active Savings or Current account', 'Premature withdrawal incurs penalty', 'Without PAN → TDS at 20% (instead of 10%)'],
        riskNote: 'Loan Against FD avoids premature withdrawal penalty. FD continues to earn interest while loan is active.',
    },
    {
        id: 'SAL-004', code: 'SALARY', label: 'Salary Account',
        icon: <Briefcase size={24} />, color: 'emerald',
        tagline: 'Zero-balance savings for salaried employees',
        applicableTo: 'Salaried Employees of Registered Corporate Clients',
        features: [
            { label: 'Min Balance', value: 'Zero (while salary credited)' },
            { label: 'Debit Card', value: 'Free Premium Card' },
            { label: 'NEFT / RTGS', value: 'Free & Unlimited' },
            { label: 'Pre-approved Loan', value: 'Personal + Credit Card' },
            { label: 'Conversion', value: 'To Regular after 3 months no salary' },
        ],
        steps: [
            { n: 1, title: 'Employer Corporate Code Verification', desc: 'Corporate code from HR → system verifies bank tie-up; determines scheme tier (Basic/Silver/Gold/Platinum)' },
            { n: 2, title: 'Employee Personal Details', desc: 'Full name, DOB, gender, nationality, marital status, father/spouse name' },
            { n: 3, title: 'Employee Work Details', desc: 'Employee ID, department, designation, employment type, date of joining, work email, salary details, HR contact' },
            { n: 4, title: 'Personal KYC Documents', desc: 'Primary ID, address proof, employment proof (salary slip / offer letter / company ID)' },
            { n: 5, title: 'Contact & Address', desc: 'Permanent home address, current address (if different), personal mobile/email' },
            { n: 6, title: 'Tax Information', desc: 'PAN/TIN, tax residence, FATCA status, Form 16 availability' },
            { n: 7, title: 'Salary Account Benefits Activation', desc: 'Select benefits by scheme tier: Debit card, insurance, pre-approved loan, credit card, Platinum lounge access' },
            { n: 8, title: 'Nominee Details', desc: 'Nominee name, DOB, relationship, guardian (if minor)' },
            { n: 9, title: 'Compliance & AML', desc: 'PEP check, AML declarations, source of funds (salary confirmed)' },
            { n: 10, title: 'Account Conversion Policy', desc: 'Acknowledge: Auto-converts to Regular Savings after 3 months no salary; employer payroll authorization' },
            { n: 11, title: 'Review, Consent & OTP', desc: 'Full summary, terms agreement, salary credit authorization' },
            { n: 12, title: 'Account Activation', desc: 'Auto: Zero-balance status, tier-based debit card, notify HR/payroll, insurance covers' },
        ],
        docs: ['2 Passport-size Photos', 'Primary Photo ID', 'Address Proof (≤3 months)', 'PAN Card / Tax ID', 'Employment Proof (Salary Slip / Offer Letter)', 'Company ID Card'],
        special: ['Corporate Code required from HR before proceeding', 'Work email domain must match corporate domain'],
        riskNote: 'Source of funds auto-confirmed as Salary. Risk typically LOW.',
    },
    {
        id: 'STU-005', code: 'STUDENT', label: 'Student Account',
        icon: <GraduationCap size={24} />, color: 'violet',
        tagline: 'Simplified banking for students aged 16–25',
        applicableTo: 'Students aged 16–25 enrolled in recognized educational institutions',
        features: [
            { label: 'Min Balance', value: 'Zero or very low' },
            { label: 'Debit Card', value: 'Free Classic (daily limits apply)' },
            { label: 'Education Loan', value: 'Pre-qualification available' },
            { label: 'Forex Card', value: 'Available for international students' },
            { label: 'Auto-Upgrade', value: 'To Regular Savings on graduation' },
        ],
        steps: [
            { n: 1, title: 'Student Age & Eligibility Check', desc: 'Age calc: <16 = ineligible; 16–17 = minor (guardian req); 18–25 = eligible; >25 = redirect to Savings' },
            { n: 2, title: 'Student Personal Details', desc: 'Full name, DOB, gender, nationality, parents\' names' },
            { n: 3, title: 'Guardian Details', desc: 'Mandatory if student below 18. Guardian KYC, scope of authority, joint signature requirement' },
            { n: 4, title: 'Educational Institution Details', desc: 'Institution name/type, course, year, student ID, graduation year; international student visa details' },
            { n: 5, title: 'Student KYC Documents', desc: 'Primary ID, address proof (parent\'s OK), student ID card / enrollment certificate' },
            { n: 6, title: 'Contact & Address', desc: 'Home address, current/hostel address (if different), student/parent mobile' },
            { n: 7, title: 'Account Services & Benefits', desc: 'Zero balance, classic debit card, student discounts, education loan pre-qualification, forex card (intl.)' },
            { n: 8, title: 'Tax Information', desc: 'PAN (if taxable income), FATCA status; most students have no taxable income' },
            { n: 9, title: 'Nominee Details', desc: 'Below 18: guardian auto-nominated. Above 18: standard nominee form' },
            { n: 10, title: 'Graduation Upgrade Policy', desc: 'Acknowledge auto-upgrade to Regular Savings on graduation or age 25; notify bank on graduation' },
            { n: 11, title: 'Compliance & AML', desc: 'Student/guardian PEP check, source of funds (allowance/scholarship/part-time)' },
            { n: 12, title: 'Review, Consent & OTP', desc: 'Signed by student (18+) OR guardian (below 18)' },
            { n: 13, title: 'Account Activation', desc: 'Auto: Student transaction limits, guardian controls, merchant discounts, graduation review reminder' },
        ],
        docs: ['2 Passport-size Photos (student + guardian if minor)', 'Student Primary Photo ID', 'Address Proof (parent\'s OK)', 'Student ID Card (with photo + institution seal)', 'Enrollment / Bonafide Certificate', 'Guardian ID + Address Proof (if <18)', 'Student Visa + Admission Letter (international)', 'PAN Card (if taxable income)'],
        special: ['Age eligibility check is mandatory first step', 'Transaction limits auto-applied by age', 'Guardian can modify spending limits online'],
        riskNote: 'Daily ATM: ₹5K (<18) / ₹10K (18+) · Daily POS: ₹7.5K (<18) / ₹25K (18+)',
    },
    {
        id: 'SEN-006', code: 'SENIOR_CITIZEN', label: 'Senior Citizen Account',
        icon: <Star size={24} />, color: 'rose',
        tagline: 'Exclusive benefits for customers aged 60+',
        applicableTo: 'Individuals Aged 60 Years and Above',
        features: [
            { label: 'Savings Interest', value: 'Standard + 0.25–0.50% p.a.' },
            { label: 'FD Interest', value: 'Standard + 0.25–0.50% p.a.' },
            { label: 'Priority Banking', value: 'Dedicated counters' },
            { label: 'Doorstep Banking', value: 'Available' },
            { label: 'Insurance', value: 'Free accident & health cover' },
        ],
        steps: [
            { n: 1, title: 'Age Eligibility Verification', desc: 'Age 60–79 = Senior Citizen; Age 80+ = Super Senior (enhanced rates). Proof of age mandatory.' },
            { n: 2, title: 'Personal Details', desc: 'Full name, DOB, gender, marital status, nationality, spouse/children names. Staff may assist.' },
            { n: 3, title: 'Identity & KYC Documents', desc: 'Primary ID (incl. Senior Citizen Govt Card), address proof; Doorstep KYC service if unable to visit branch' },
            { n: 4, title: 'Contact & Address', desc: 'Home address, primary mobile (may be family member\'s with consent), preferred: SMS/Phone Call/Post' },
            { n: 5, title: 'Pension & Income Details', desc: 'Pension type (Govt/Military/Private/EPF), PPO number, monthly amount, port pension to this account' },
            { n: 6, title: 'Health & Accessibility Requirements', desc: 'Wheelchair access, doorstep banking, large print statements, voice-assisted banking, digital literacy level' },
            { n: 7, title: 'Authorized Representative / Caregiver', desc: 'Optional: family member/caregiver with defined scope of authority + Power of Attorney' },
            { n: 8, title: 'Senior Citizen Benefits Activation', desc: 'Higher interest, priority queue, free passbook, doorstep services, insurance covers, estate planning' },
            { n: 9, title: 'Tax Information', desc: 'PAN/TIN, Form 15H (TDS exemption for 60+), FATCA/CRS declaration' },
            { n: 10, title: 'Nominee Details', desc: 'Strongly recommended. Nominee + estate planning guidance available.' },
            { n: 11, title: 'Compliance & AML', desc: 'PEP check, AML declarations, source of funds (pension/savings/investments)' },
            { n: 12, title: 'Review, Consent & Signature', desc: 'Staff reads summary aloud. Options: Hand Signature / Thumb Impression / OTP' },
            { n: 13, title: 'Account Activation', desc: 'Auto: Senior rate, dedicated RM, priority status, insurance, doorstep KYC (if requested)' },
        ],
        docs: ['2 Passport-size Photos', 'Primary Photo ID', 'Proof of Age (if not in primary ID)', 'Address Proof (≤3 months)', 'PAN Card / Tax ID', 'Pension Card / PPO (if pensioner)', 'Authorized Representative ID (if applicable)', 'Power of Attorney (if applicable)', 'Form 15H (if applicable)'],
        special: ['Doorstep KYC available for physically unable customers', 'Staff note: Speak clearly, offer to assist filling form', 'Thumb impression accepted with witness + staff attestation'],
        riskNote: '60–79 yrs: Senior rates | 80+ yrs: Super Senior enhanced rates + all priority services',
    },
    {
        id: 'NRI-007', code: 'NRI', label: 'NRI Account',
        icon: <Globe size={24} />, color: 'teal',
        tagline: 'NRE / NRO / FCNR — FEMA compliant banking',
        applicableTo: 'Indian Nationals / PIOs Residing Outside India',
        features: [
            { label: 'NRE Account', value: 'Fully repatriable, tax-free' },
            { label: 'NRO Account', value: 'India income, limited repatriation' },
            { label: 'FCNR', value: 'FD in foreign currency' },
            { label: 'Repatriation', value: 'NRE: Full | NRO: $1M/year' },
            { label: 'Regulation', value: 'FEMA compliant' },
        ],
        steps: [
            { n: 1, title: 'NRI Status & Account Subtype Selection', desc: 'Confirm NRI/PIO status (OCI/PIO card); Choose NRE / NRO / FCNR / Both NRE+NRO; Account format (Savings/FD)' },
            { n: 2, title: 'Personal Details', desc: 'Full name, DOB, gender, nationality type (Indian/Dual/Foreign origin of Indian)' },
            { n: 3, title: 'Passport & Overseas Identity', desc: 'Indian passport (all pages), OCI/PIO card, overseas government-issued ID' },
            { n: 4, title: 'NRI / Residency Status Proof', desc: 'Country of residence, visa type/number/expiry, overseas address + address proof' },
            { n: 5, title: 'Indian Address', desc: 'Mandatory for NRO accounts; Indian property/Aadhaar/family utility bill accepted' },
            { n: 6, title: 'Overseas Contact Details', desc: 'Overseas mobile/email, preferred time zone, contact hours, language preference' },
            { n: 7, title: 'Employment & Income (Overseas)', desc: 'Overseas employment status, income range, India-based income sources (for NRO)' },
            { n: 8, title: 'Remittance Details', desc: 'Remittance country, annual amount, frequency, purpose, SWIFT/IBAN of overseas bank' },
            { n: 9, title: 'Tax & FEMA Compliance', desc: 'Indian PAN, overseas TIN, FATCA (US persons: W-9), CRS, DTAA + TRC upload, FEMA declaration' },
            { n: 10, title: 'Power of Attorney', desc: 'Optional: Appoint local POA holder in India; define scope; notarized/apostilled document' },
            { n: 11, title: 'Account Services & Preferences', desc: 'International debit card, NRI internet portal, mutual funds/PIS/NPS, FCNR details' },
            { n: 12, title: 'Nominee Details', desc: 'Nominee residence (India or abroad), NRI or Resident Indian status' },
            { n: 13, title: 'Compliance & AML', desc: 'PEP (India + Global), OFAC/UN/RBI watchlist, adverse media. NRI default = MEDIUM risk' },
            { n: 14, title: 'Review, Consent & Signature', desc: 'Options: Digital (Aadhaar e-sign), OTP, physical courier, Consulate/Embassy attestation' },
            { n: 15, title: 'Account Activation', desc: 'Auto: SWIFT code, NRI KYC, OFAC/sanctions, POA registration, DTAA rate, NRI RM assignment' },
        ],
        docs: ['Valid Indian Passport (all pages)', 'Valid Visa / Residency Permit', 'OCI / PIO Card (if applicable)', 'Overseas Address Proof (≤3 months)', 'Indian Address Proof', 'Indian PAN Card (mandatory)', '2 Passport-size Photos', 'FATCA W-9 (US Persons) / CRS Self-Certification', 'Tax Residency Certificate / TRC (DTAA)', 'POA Document (Registered / Notarized / Apostilled)', 'Overseas Employment Proof'],
        special: ['FEMA regulations apply to all NRI accounts', 'NRI accounts default to MEDIUM risk rating', 'DTAA reduces TDS on NRO interest'],
        riskNote: 'Enhanced OFAC/UN/RBI/PEP checks. NRI default risk = MEDIUM. High → NRI Compliance Team.',
    },
    {
        id: 'JNT-008', code: 'JOINT', label: 'Joint Account',
        icon: <Users size={24} />, color: 'orange',
        tagline: 'Shared account for 2–4 individuals',
        applicableTo: 'Two or More Individuals Sharing a Bank Account',
        features: [
            { label: 'Max Holders', value: '4 individuals' },
            { label: 'Base Types', value: 'Savings / Current / FD' },
            { label: 'Debit Cards', value: 'Issued to each holder' },
            { label: 'Mode of Operation', value: 'EOS / Jointly / Former or Survivor' },
            { label: 'Account Changes', value: 'Consent of all holders' },
        ],
        steps: [
            { n: 1, title: 'Base Account Type & Holder Count', desc: 'Select Savings/Current/FD base; Number of holders (2–4); Mode of Operation (EOS / Jointly / Former or Survivor / Anyone or Survivor)' },
            { n: 2, title: 'Primary Holder — Personal Details', desc: 'Full name, DOB, gender, nationality, relationship to other holders' },
            { n: 3, title: 'Primary Holder — KYC Documents', desc: 'Primary ID, address proof, photo, signature specimen' },
            { n: 4, title: 'Primary Holder — Contact & Address', desc: 'Permanent address, correspondence address, mobile, email, PAN' },
            { n: 5, title: 'Joint Holder 2 — Full Details', desc: 'Complete personal info + KYC + contact + access level' },
            { n: 6, title: 'Joint Holder 3 — Full Details', desc: 'If 3+ holders: complete personal info + KYC + contact' },
            { n: 7, title: 'Joint Holder 4 — Full Details', desc: 'If 4 holders: complete personal info + KYC + contact' },
            { n: 8, title: 'Employment & Income (All Holders)', desc: 'Employment status, income, primary purpose of joint account' },
            { n: 9, title: 'Account Services & Debit Card Allocation', desc: 'Services + individual debit card variant/limits per holder; statement sent to all or primary only' },
            { n: 10, title: 'Nominee Details', desc: 'External nominee (mandatory for Jointly operated). Survivor inherits under EOS.' },
            { n: 11, title: 'Tax Information — All Holders', desc: 'PAN/TIN per holder; FATCA if ANY holder is US Person → entire account reported' },
            { n: 12, title: 'Joint Account Dispute & Operational Policy', desc: 'Dispute = account freeze; death policy per mode; all holders sign acknowledgement' },
            { n: 13, title: 'Compliance & AML — All Holders', desc: 'PEP for all holders; PEP in ANY holder → EDD for entire account; sanctions for all' },
            { n: 14, title: 'Initial Deposit', desc: 'Amount, mode, deposited by which holder(s)' },
            { n: 15, title: 'Review, Consent & Signatures — All Holders', desc: 'Every holder must independently sign/OTP confirm' },
            { n: 16, title: 'Account Activation', desc: 'Auto: All holders\' names on account, KYC + AML for all, debit cards per allocation, mode of operation flag' },
        ],
        docs: ['Per Each Holder: 2 Photos, Primary ID, Address Proof, PAN, FATCA Declaration (if US Person)', 'For Account: Joint Application Form (all signed), Initial Deposit, Nomination Form (all signed)'],
        special: ['PEP in ANY holder = EDD for entire account', 'US Person in ANY holder = FATCA for entire account', 'Mode of operation change requires ALL holders\' written consent'],
        riskNote: 'Risk assessed on highest-risk holder. Dispute → auto-freeze until all holders\' written consent or court order.',
    },
];

const COLOR_MAP: Record<string, { bg: string; text: string; border: string; lite: string; badge: string }> = {
    indigo: { bg: 'bg-indigo-600', text: 'text-indigo-600 dark:text-indigo-400', border: 'border-indigo-200 dark:border-indigo-800', lite: 'bg-indigo-50 dark:bg-indigo-900/20', badge: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300' },
    sky: { bg: 'bg-sky-600', text: 'text-sky-600 dark:text-sky-400', border: 'border-sky-200 dark:border-sky-800', lite: 'bg-sky-50 dark:bg-sky-900/20', badge: 'bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300' },
    amber: { bg: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-800', lite: 'bg-amber-50 dark:bg-amber-900/20', badge: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
    emerald: { bg: 'bg-emerald-600', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-800', lite: 'bg-emerald-50 dark:bg-emerald-900/20', badge: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
    violet: { bg: 'bg-violet-600', text: 'text-violet-600 dark:text-violet-400', border: 'border-violet-200 dark:border-violet-800', lite: 'bg-violet-50 dark:bg-violet-900/20', badge: 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300' },
    rose: { bg: 'bg-rose-600', text: 'text-rose-600 dark:text-rose-400', border: 'border-rose-200 dark:border-rose-800', lite: 'bg-rose-50 dark:bg-rose-900/20', badge: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300' },
    teal: { bg: 'bg-teal-600', text: 'text-teal-600 dark:text-teal-400', border: 'border-teal-200 dark:border-teal-800', lite: 'bg-teal-50 dark:bg-teal-900/20', badge: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300' },
    orange: { bg: 'bg-orange-500', text: 'text-orange-600 dark:text-orange-400', border: 'border-orange-200 dark:border-orange-800', lite: 'bg-orange-50 dark:bg-orange-900/20', badge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' },
};

function fadeUp(delay = 0) {
    return { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay } };
}

export default function OnboardingProcessViewer({ onBack, onStartOnboarding }: Props) {
    const [selected, setSelected] = useState<string | null>(null);
    const [expandedStep, setExpandedStep] = useState<number | null>(null);
    const [tab, setTab] = useState<'steps' | 'docs' | 'features'>('steps');

    const acct = selected ? ACCOUNT_TYPES.find(a => a.id === selected) : null;
    const clr = acct ? COLOR_MAP[acct.color] : null;

    return (
        <div className="space-y-6 pb-10">
            {/* ── Header ───────────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                    <button onClick={onBack}
                        className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-colors">
                        <ArrowLeft size={15} className="text-slate-600 dark:text-slate-300" />
                    </button>
                    <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500">Customer Onboarding</p>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Onboarding Process Guide</h1>
                        <p className="text-xs text-slate-500 mt-0.5">Select an account type to view its complete onboarding process</p>
                    </div>
                </div>
                {selected && onStartOnboarding && (
                    <motion.button
                        onClick={() => onStartOnboarding(acct?.code ?? '')}
                        className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                        <Plus size={14} /> Start Onboarding
                    </motion.button>
                )}
            </div>

            {/* ── Account Type Grid ─────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {ACCOUNT_TYPES.map((a, i) => {
                    const c = COLOR_MAP[a.color];
                    const isSelected = selected === a.id;
                    return (
                        <motion.button key={a.id} {...fadeUp(0.04 * i)}
                            onClick={() => { setSelected(isSelected ? null : a.id); setExpandedStep(null); setTab('steps'); }}
                            className={cn('p-3 rounded-2xl border-2 text-center transition-all hover:shadow-md flex flex-col items-center gap-2',
                                isSelected ? `${c.bg} border-transparent shadow-lg` : `bg-white dark:bg-neutral-900 ${c.border} hover:${c.lite}`)}>
                            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center',
                                isSelected ? 'bg-white/20 text-white' : `${c.lite} ${c.text}`)}>
                                {a.icon}
                            </div>
                            <div>
                                <p className={cn('text-[10px] font-bold leading-tight', isSelected ? 'text-white' : 'text-slate-800 dark:text-white')}>{a.label}</p>
                                <p className={cn('text-[9px] mt-0.5', isSelected ? 'text-white/70' : 'text-slate-400')}>{a.id}</p>
                            </div>
                            <div className={cn('text-[9px] font-semibold px-2 py-0.5 rounded-full',
                                isSelected ? 'bg-white/20 text-white' : `${c.badge}`)}>
                                {a.steps.length} Steps
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            {/* ── Detail Panel ──────────────────────────────────────────── */}
            <AnimatePresence>
                {acct && clr && (
                    <div key={acct.id}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm overflow-hidden">

                        {/* Header band */}
                        <div className={cn('px-6 py-5', clr.lite, `border-b ${clr.border}`)}>
                            <div className="flex items-start justify-between gap-4 flex-wrap">
                                <div className="flex items-center gap-4">
                                    <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center', clr.lite, 'border-2', clr.border, clr.text)}>
                                        {acct.icon}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{acct.label}</h2>
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', clr.badge)}>{acct.id}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{acct.tagline}</p>
                                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">👥 {acct.applicableTo}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-xs flex-wrap">
                                    {[
                                        { icon: <CheckCircle2 size={12} />, label: `${acct.steps.length} Total Steps` },
                                        { icon: <FileText size={12} />, label: `${acct.docs.length} Documents` },
                                        { icon: <Shield size={12} />, label: 'AML + KYC' },
                                    ].map(item => (
                                        <div key={item.label} className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold', clr.badge)}>
                                            {item.icon}{item.label}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Tab selector */}
                        <div className="flex border-b border-slate-100 dark:border-neutral-800 px-6">
                            {(['steps', 'docs', 'features'] as const).map(t => (
                                <button key={t} onClick={() => setTab(t)}
                                    className={cn('px-4 py-3 text-xs font-semibold border-b-2 transition-all capitalize',
                                        tab === t ? `border-current ${clr.text}` : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300')}>
                                    {t === 'steps' ? `Process Steps (${acct.steps.length})` : t === 'docs' ? `Required Documents (${acct.docs.length})` : 'Account Features'}
                                </button>
                            ))}
                        </div>

                        <div className="p-6">
                            <AnimatePresence mode="wait">
                                {/* ── Steps Tab ── */}
                                {tab === 'steps' && (
                                    <div key="steps"
                                        className="space-y-2">
                                        {acct.steps.map((s, i) => (
                                            <div key={s.n}
                                                className={cn('rounded-xl border transition-all overflow-hidden',
                                                    expandedStep === i ? `${clr.border} ${clr.lite}` : 'border-slate-100 dark:border-neutral-800 hover:border-slate-200 dark:hover:border-neutral-700')}>
                                                <button className="w-full flex items-center gap-3 px-4 py-3 text-left"
                                                    onClick={() => setExpandedStep(expandedStep === i ? null : i)}>
                                                    <div className={cn('w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0',
                                                        expandedStep === i ? `${clr.bg} text-white` : `${clr.badge}`)}>
                                                        {s.n}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-xs font-semibold text-slate-800 dark:text-white">{s.title}</p>
                                                    </div>
                                                    <div className="flex items-center gap-2 flex-shrink-0">
                                                        {s.n === acct.steps.length && (
                                                            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Backend Auto</span>
                                                        )}
                                                        <ChevronDown size={14} className={cn('text-slate-400 transition-transform', expandedStep === i && 'rotate-180')} />
                                                    </div>
                                                </button>
                                                <AnimatePresence>
                                                    {expandedStep === i && (
                                                        <div
                                                            className="px-4 pb-3 pl-14">
                                                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                                                        </div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        ))}

                                        {/* Risk note */}
                                        <div className="mt-4 flex items-start gap-2 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                            <AlertTriangle size={13} className="text-amber-500 flex-shrink-0 mt-0.5" />
                                            <p className="text-[11px] text-slate-600 dark:text-slate-400">{acct.riskNote}</p>
                                        </div>
                                    </div>
                                )}

                                {/* ── Docs Tab ── */}
                                {tab === 'docs' && (
                                    <div key="docs">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                                            {acct.docs.map((d, i) => (
                                                <div key={i} className={cn('flex items-start gap-3 p-3 rounded-xl border', clr.border, clr.lite)}>
                                                    <div className={cn('w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5', clr.badge)}>
                                                        <FileText size={11} />
                                                    </div>
                                                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-tight">{d}</p>
                                                </div>
                                            ))}
                                        </div>
                                        {acct.special.length > 0 && (
                                            <div className="space-y-2">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Special Requirements</p>
                                                {acct.special.map((s, i) => (
                                                    <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800">
                                                        <Info size={12} className="text-amber-600 flex-shrink-0 mt-0.5" />
                                                        <p className="text-xs text-amber-700 dark:text-amber-400">{s}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* ── Features Tab ── */}
                                {tab === 'features' && (
                                    <div key="features">
                                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                                            {acct.features.map((feat, i) => (
                                                <div key={i} className={cn('p-4 rounded-2xl border text-center', clr.border, clr.lite)}>
                                                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mb-1">{feat.label}</p>
                                                    <p className={cn('text-xs font-bold', clr.text)}>{feat.value}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* CTA Footer */}
                        {onStartOnboarding && (
                            <div className={cn('px-6 py-4 border-t flex items-center justify-between gap-4 flex-wrap', clr.border, clr.lite)}>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Ready to onboard a new customer into a <strong>{acct.label}</strong>?
                                </p>
                                <button onClick={() => onStartOnboarding(acct.code)}
                                    className={cn('flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white transition-colors shadow-sm', clr.bg)}>
                                    <Plus size={13} /> Open New {acct.label}
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </AnimatePresence>

            {/* ── Empty State ───────────────────────────────────────────── */}
            {!selected && (
                <div {...fadeUp(0.2)}
                    className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-4">
                        <Eye size={28} className="text-indigo-400" />
                    </div>
                    <h3 className="text-base font-bold text-slate-700 dark:text-white mb-1">Select an Account Type</h3>
                    <p className="text-sm text-slate-400 dark:text-slate-500 max-w-md">
                        Click any account type above to view its complete step-by-step onboarding process, required documents, and features.
                    </p>
                </div>
            )}
        </div>
    );
}

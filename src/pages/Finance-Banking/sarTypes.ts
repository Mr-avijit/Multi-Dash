export type SARStatus = 'Draft' | 'Under Review' | 'Filed' | 'Escalated' | 'Rejected';
export type SARCategory = 'Money Laundering' | 'Terrorist Financing' | 'Structured Transactions' | 'Identity Fraud' | 'Insider Trading' | 'Wire Fraud' | 'Cyber Fraud' | 'Tax Evasion';
export type SARPriority = 'Critical' | 'High' | 'Medium' | 'Low';

export interface SAR {
    id: string;
    ref: string;
    category: SARCategory;
    priority: SARPriority;
    status: SARStatus;
    subject: string;
    accNo: string;
    amount: number;
    location: string;
    reportedBy: string;
    assignedTo: string;
    detectedAt: string;
    filingDeadline: string;
    fiuRef: string;
    remarks: string;
    riskScore: number;
}

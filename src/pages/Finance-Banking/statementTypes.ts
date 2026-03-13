// Shared types for Account Statements feature
export type Channel = 'Email' | 'Download' | 'SMS' | 'NetBanking' | 'Print';
export type Period = 'Monthly' | 'Quarterly' | 'Annual' | 'Custom';

export interface Statement {
    id: string;
    accountNo: string;
    holderName: string;
    accountType: string;
    branch: string;
    period: Period;
    fromDate: string;
    toDate: string;
    generatedOn: string;
    channel: Channel;
    status: 'Delivered' | 'Pending' | 'Failed';
    txnCount: number;
    openingBal: number;
    closingBal: number;
    size: string;
}

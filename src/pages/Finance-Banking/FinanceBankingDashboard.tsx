import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { SidebarCard } from './SidebarCard';
import { Header } from './Header';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { SearchPopup } from '@/components/ui/search-popup';
import { BackToHomeButton } from '@/components/ui/back-to-home-button';
import { DashboardLoader } from '@/components/ui/dashboard-loader';
import { userPrefs } from '@/lib/userPrefs';
import Overview from './Overview';
import ExecutiveSummary from './ExecutiveSummary';
import BranchDashboard from './BranchDashboard';
import RealTimeAnalytics from './RealTimeAnalytics';
import AllCustomers from './AllCustomers';
import IndividualCustomers from './IndividualCustomers';
import CorporateCustomers from './CorporateCustomers';
import KYCVerification from './KYCVerification';
import CustomerOnboarding from './CustomerOnboarding';
import CustomerProfiles from './CustomerProfiles';
import BlacklistedCustomers from './BlacklistedCustomers';
import CustomerSupportTickets from './CustomerSupportTickets';
import AllAccounts from './AllAccounts';
import SavingsAccounts from './SavingsAccounts';
import CurrentAccounts from './CurrentAccounts';
import FixedDepositAccounts from './FixedDepositAccounts';
import RecurringDepositAccounts from './RecurringDepositAccounts';
import JointAccounts from './JointAccounts';
import DormantAccounts from './DormantAccounts';
import AccountOpeningRequests from './AccountOpeningRequests';
import AccountClosureRequests from './AccountClosureRequests';
import AccountStatements from './AccountStatements';
import AllTransactions from './AllTransactions';
import FundTransfers from './FundTransfers';
import Deposits from './Deposits';
import Withdrawals from './Withdrawals';
import PaymentHistory from './PaymentHistory';
import PendingTransactions from './PendingTransactions';
import FailedReversed from './FailedReversed';
import TransactionLimits from './TransactionLimits';
import TransactionDisputes from './TransactionDisputes';
import AllCards from './AllCards';
import DebitCards from './DebitCards';
import CreditCards from './CreditCards';
import PrepaidCards from './PrepaidCards';
import VirtualCards from './VirtualCards';
import CardIssuanceRequests from './CardIssuanceRequests';
import CardBlockUnblock from './CardBlockUnblock';
import CardLimitManagement from './CardLimitManagement';
import PINManagement from './PINManagement';
import CardTransactionHistory from './CardTransactionHistory';
import AllLoans from './AllLoans';
import PersonalLoans from './PersonalLoans';
import HomeMortgageLoans from './HomeMortgageLoans';
import AutoLoans from './AutoLoans';
import GoldLoans from './GoldLoans';
import BusinessLoans from './BusinessLoans';
import EducationLoans from './EducationLoans';
import LoanApplicationsPage from './LoanApplicationsPage';
import LoanRepayments from './LoanRepayments';
import EMISchedule from './EMISchedule';
import OverdueNPALoans from './OverdueNPALoans';
import LoanRestructuring from './LoanRestructuring';
import CollateralManagement from './CollateralManagement';
import AllInvestmentProducts from './AllInvestmentProducts';
import FixedDeposits from './FixedDeposits';
import RecurringDeposits from './RecurringDeposits';
import MutualFunds from './MutualFunds';
import StocksEquities from './StocksEquities';
import BondsSecurities from './BondsSecurities';
import PortfolioManagement from './PortfolioManagement';
import InvestmentApplications from './InvestmentApplications';
import MaturityAlerts from './MaturityAlerts';
import CashLiquidityManagement from './CashLiquidityManagement';
import InterbankTransactions from './InterbankTransactions';
import ForexManagement from './ForexManagement';
import MoneyMarketOperations from './MoneyMarketOperations';
import TreasuryInvestmentPortfolio from './TreasuryInvestmentPortfolio';
import TreasuryReports from './TreasuryReports';
import FraudAlerts from './FraudAlerts';
import SuspiciousActivityReports from './SuspiciousActivityReports';
import AMLMonitor from './AMLMonitor';
import RiskAssessment from './RiskAssessment';
import BlockedAccounts from './BlockedAccounts';
import FraudCases from './FraudCases';
import ComplianceReports from './ComplianceReports';
import AuditTrailLogs from './AuditTrailLogs';
import FinancialReports from './FinancialReports';
import TransactionReports from './TransactionReports';
import CustomerReports from './CustomerReports';
import LoanReports from './LoanReports';
import CardReports from './CardReports';
import BranchReports from './BranchReports';
import RegulatoryReports from './RegulatoryReports';
import CustomReportBuilder from './CustomReportBuilder';
import ScheduledReports from './ScheduledReports';
import AllNotifications from './AllNotifications';
import SystemAlerts from './SystemAlerts';
import CustomerAlerts from './CustomerAlerts';
import ComplianceAlerts from './ComplianceAlerts';
import AlertTemplates from './AlertTemplates';
import NotificationSettings from './NotificationSettings';
import AllBranches from './AllBranches';
import AddBranchPage from './AddBranchPage';
import BranchPerformance from './BranchPerformance';
import ATMManagement from './ATMManagement';
import BranchStaff from './BranchStaff';
import BranchSettings from './BranchSettings';
import HelpDocumentation from './HelpDocumentation';
import SupportContact from './SupportContact';

export default function FinanceBankingDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarLocked, setIsSidebarLocked] = useState(() => !userPrefs.getSidebarCollapsed());
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => userPrefs.getDarkMode());
  const [isSearchPopupOpen, setIsSearchPopupOpen] = useState(false);
  // ── URL-hash driven navigation ──────────────────────────────────────────
  const viewFromHash = (): string => {
    try {
      const raw = window.location.hash.replace(/^#/, '');
      return raw ? decodeURIComponent(raw) : 'Overview / Home';
    } catch {
      return 'Overview / Home';
    }
  };
  const [activeView, setActiveView] = useState<string>(viewFromHash);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const isDesktopSidebarCollapsed = !isSidebarLocked && !isSidebarHovered;

  // Sync hash → state when browser back/forward is used
  useEffect(() => {
    const onHashChange = () => setActiveView(viewFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Sync state → hash whenever activeView changes
  useEffect(() => {
    const encoded = encodeURIComponent(activeView);
    if (window.location.hash !== `#${encoded}`) {
      window.history.pushState(null, '', `#${encoded}`);
    }
  }, [activeView]);

  useEffect(() => {
    userPrefs.setDarkMode(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    userPrefs.setSidebarCollapsed(!isSidebarLocked);
  }, [isSidebarLocked]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobileMenuOpen && sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        const target = event.target as HTMLElement;
        const isHamburger = target.closest('button[aria-label="Toggle menu"]');
        if (!isHamburger) {
          setIsMobileMenuOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  const handleSearchClick = () => {
    setIsMobileMenuOpen(false);
    setIsSearchPopupOpen(true);
  };

  const handleNavigate = (view: string) => {
    setActiveView(view);
    // hash update is handled by the useEffect above
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
    // Scroll content back to top on section change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewText = new URLSearchParams(window.location.search).get('view') || 'Finance & Banking';

  return (
    <DashboardLoader name="Finance & Banking" themeColor="140 70% 40%">
      <div className="min-h-screen p-6 font-sans transition-colors duration-300">
        <div className="flex flex-col lg:flex-row gap-6 max-w-[1600px] mx-auto lg:h-[calc(100vh-3rem)]">
          <aside
            className={cn(
              "flex-shrink-0 hidden lg:block h-full transition-all duration-300 ease-in-out relative z-20",
              isDesktopSidebarCollapsed ? "w-20" : "w-64"
            )}
            onMouseEnter={() => !isSidebarLocked && setIsSidebarHovered(true)}
            onMouseLeave={() => !isSidebarLocked && setIsSidebarHovered(false)}
          >
            <SidebarCard
              className="h-full"
              isCollapsed={isDesktopSidebarCollapsed}
              isLocked={isSidebarLocked}
              onToggleLock={() => setIsSidebarLocked(!isSidebarLocked)}
              isDarkMode={isDarkMode}
              toggleTheme={() => setIsDarkMode(!isDarkMode)}
              onSearchClick={handleSearchClick}
              activeView={activeView}
              onNavigate={handleNavigate}
            />
          </aside>

          <main className="flex-1 flex flex-col min-w-0 h-full relative">
            <Header
              isOpen={isMobileMenuOpen}
              onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isDarkMode={isDarkMode}
              toggleTheme={() => setIsDarkMode(!isDarkMode)}
              activeView={viewText}
            />

            <AnimatePresence>
              {isMobileMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-30 lg:hidden"
                  />
                  <div
                    ref={sidebarRef}
                    className="fixed top-[110px] left-6 w-64 z-40 lg:hidden h-[calc(100vh-140px)]"
                  >
                    <SidebarCard
                      className="shadow-2xl border border-slate-100 dark:border-neutral-800 h-full"
                      isDarkMode={isDarkMode}
                      toggleTheme={() => setIsDarkMode(!isDarkMode)}
                      onSearchClick={handleSearchClick}
                      activeView={activeView}
                      onNavigate={handleNavigate}
                    />
                  </div>
                </>
              )}
            </AnimatePresence>

            <SearchPopup isOpen={isSearchPopupOpen} onClose={() => setIsSearchPopupOpen(false)} />

            <div className="flex-1 overflow-y-auto mt-2 pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-200 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-700 [&::-webkit-scrollbar-thumb]:rounded-full">
              {activeView === 'Overview / Home' ? (
                <Overview />
              ) : activeView === 'Executive Summary' ? (
                <ExecutiveSummary />
              ) : activeView === 'All Branches' ? (
                <AllBranches />
              ) : activeView === 'Add New Branch' ? (
                <AddBranchPage onBack={() => setActiveView('All Branches')} />
              ) : activeView === 'Branch Performance' ? (
                <BranchPerformance />
              ) : activeView === 'ATM Management' ? (
                <ATMManagement />
              ) : activeView === 'Branch Staff' ? (
                <BranchStaff />
              ) : activeView === 'Branch Settings' ? (
                <BranchSettings />
              ) : activeView === 'Help & Documentation' ? (
                <HelpDocumentation />
              ) : activeView === 'Support / Contact Us' ? (
                <SupportContact />
              ) : activeView === 'Branch Dashboard' ? (
                <BranchDashboard />
              ) : activeView === 'Real-Time Analytics' ? (
                <RealTimeAnalytics />
              ) : activeView === 'All Customers' ? (
                <AllCustomers />
              ) : activeView === 'Individual Customers (Retail)' ? (
                <IndividualCustomers />
              ) : activeView === 'Corporate Customers (Business)' ? (
                <CorporateCustomers />
              ) : activeView === 'KYC Verification' ? (
                <KYCVerification />
              ) : activeView === 'Customer Onboarding' ? (
                <CustomerOnboarding />
              ) : activeView === 'Customer Profiles' ? (
                <CustomerProfiles />
              ) : activeView === 'Blacklisted Customers' ? (
                <BlacklistedCustomers />
              ) : activeView === 'Customer Support Tickets' ? (
                <CustomerSupportTickets />
              ) : activeView === 'All Accounts' ? (
                <AllAccounts />
              ) : activeView === 'Savings Accounts' ? (
                <SavingsAccounts />
              ) : activeView === 'Current / Checking Accounts' ? (
                <CurrentAccounts />
              ) : activeView === 'Fixed Deposit Accounts' ? (
                <FixedDepositAccounts />
              ) : activeView === 'Recurring Deposit Accounts' ? (
                <RecurringDepositAccounts />
              ) : activeView === 'Joint Accounts' ? (
                <JointAccounts />
              ) : activeView === 'Dormant Accounts' ? (
                <DormantAccounts />
              ) : activeView === 'Account Opening Requests' ? (
                <AccountOpeningRequests />
              ) : activeView === 'Account Closure Requests' ? (
                <AccountClosureRequests />
              ) : activeView === 'Account Statements' ? (
                <AccountStatements />
              ) : activeView === 'All Transactions' ? (
                <AllTransactions onNavigate={handleNavigate} />
              ) : activeView === 'Fund Transfers' ? (
                <FundTransfers />
              ) : activeView === 'Deposits' ? (
                <Deposits />
              ) : activeView === 'Withdrawals' ? (
                <Withdrawals />
              ) : activeView === 'Payment History' ? (
                <PaymentHistory />
              ) : activeView === 'Pending Transactions' ? (
                <PendingTransactions />
              ) : activeView === 'Failed / Reversed Transactions' ? (
                <FailedReversed />
              ) : activeView === 'Transaction Limits' ? (
                <TransactionLimits />
              ) : activeView === 'Transaction Disputes' ? (
                <TransactionDisputes />
              ) : activeView === 'All Cards' ? (
                <AllCards onNavigate={handleNavigate} />
              ) : activeView === 'Debit Cards' ? (
                <DebitCards onNavigate={handleNavigate} />
              ) : activeView === 'Credit Cards' ? (
                <CreditCards onNavigate={handleNavigate} />
              ) : activeView === 'Prepaid Cards' ? (
                <PrepaidCards onNavigate={handleNavigate} />
              ) : activeView === 'Virtual Cards' ? (
                <VirtualCards onNavigate={handleNavigate} />
              ) : activeView === 'Card Issuance Requests' ? (
                <CardIssuanceRequests onNavigate={handleNavigate} />
              ) : activeView === 'Card Block / Unblock' ? (
                <CardBlockUnblock onNavigate={handleNavigate} />
              ) : activeView === 'Card Limit Management' ? (
                <CardLimitManagement onNavigate={handleNavigate} />
              ) : activeView === 'PIN Management' ? (
                <PINManagement onNavigate={handleNavigate} />
              ) : activeView === 'Card Transaction History' ? (
                <CardTransactionHistory onNavigate={handleNavigate} />
              ) : activeView === 'All Loans' ? (
                <AllLoans onNavigate={handleNavigate} />
              ) : activeView === 'Personal Loans' ? (
                <PersonalLoans onNavigate={handleNavigate} />
              ) : activeView === 'Home / Mortgage Loans' ? (
                <HomeMortgageLoans onNavigate={handleNavigate} />
              ) : activeView === 'Auto Loans' ? (
                <AutoLoans onNavigate={handleNavigate} />
              ) : activeView === 'Gold Loans' ? (
                <GoldLoans onNavigate={handleNavigate} />
              ) : activeView === 'Business Loans' ? (
                <BusinessLoans onNavigate={handleNavigate} />
              ) : activeView === 'Education Loans' ? (
                <EducationLoans onNavigate={handleNavigate} />
              ) : activeView === 'Loan Applications' ? (
                <LoanApplicationsPage onNavigate={handleNavigate} />
              ) : activeView === 'Loan Repayments' ? (
                <LoanRepayments onNavigate={handleNavigate} />
              ) : activeView === 'EMI Schedule' ? (
                <EMISchedule onNavigate={handleNavigate} />
              ) : activeView === 'Overdue / NPA Loans' ? (
                <OverdueNPALoans onNavigate={handleNavigate} />
              ) : activeView === 'Loan Restructuring' ? (
                <LoanRestructuring onNavigate={handleNavigate} />
              ) : activeView === 'Collateral Management' ? (
                <CollateralManagement onNavigate={handleNavigate} />
              ) : activeView === 'All Investment Products' ? (
                <AllInvestmentProducts onNavigate={handleNavigate} />
              ) : activeView === 'Fixed Deposits (FD)' ? (
                <FixedDeposits onNavigate={handleNavigate} />
              ) : activeView === 'Recurring Deposits (RD)' ? (
                <RecurringDeposits onNavigate={handleNavigate} />
              ) : activeView === 'Mutual Funds' ? (
                <MutualFunds onNavigate={handleNavigate} />
              ) : activeView === 'Stocks & Equities' ? (
                <StocksEquities onNavigate={handleNavigate} />
              ) : activeView === 'Bonds & Securities' ? (
                <BondsSecurities onNavigate={handleNavigate} />
              ) : activeView === 'Portfolio Management' ? (
                <PortfolioManagement onNavigate={handleNavigate} />
              ) : activeView === 'Investment Applications' ? (
                <InvestmentApplications onNavigate={handleNavigate} />
              ) : activeView === 'Maturity Alerts' ? (
                <MaturityAlerts onNavigate={handleNavigate} />
              ) : activeView === 'Cash & Liquidity Management' ? (
                <CashLiquidityManagement onNavigate={handleNavigate} />
              ) : activeView === 'Interbank Transactions' ? (
                <InterbankTransactions onNavigate={handleNavigate} />
              ) : activeView === 'Foreign Exchange (Forex)' ? (
                <ForexManagement onNavigate={handleNavigate} />
              ) : activeView === 'Money Market Operations' ? (
                <MoneyMarketOperations onNavigate={handleNavigate} />
              ) : activeView === 'Investment Portfolio' ? (
                <TreasuryInvestmentPortfolio onNavigate={handleNavigate} />
              ) : activeView === 'Treasury Reports' ? (
                <TreasuryReports onNavigate={handleNavigate} />
              ) : activeView === 'Fraud Alerts' ? (
                <FraudAlerts />
              ) : activeView === 'Suspicious Activity Reports (SAR)' ? (
                <SuspiciousActivityReports />
              ) : activeView === 'AML (Anti-Money Laundering) Monitor' ? (
                <AMLMonitor />
              ) : activeView === 'Risk Assessment' ? (
                <RiskAssessment />
              ) : activeView === 'Blocked Accounts' ? (
                <BlockedAccounts />
              ) : activeView === 'Fraud Cases' ? (
                <FraudCases />
              ) : activeView === 'Compliance Reports' ? (
                <ComplianceReports />
              ) : activeView === 'Audit Trail / Logs' ? (
                <AuditTrailLogs />
              ) : activeView === 'Financial Reports' ? (
                <FinancialReports />
              ) : activeView === 'Transaction Reports' ? (
                <TransactionReports />
              ) : activeView === 'Customer Reports' ? (
                <CustomerReports />
              ) : activeView === 'Loan Reports' ? (
                <LoanReports />
              ) : activeView === 'Card Reports' ? (
                <CardReports />
              ) : activeView === 'Branch-wise Reports' ? (
                <BranchReports />
              ) : activeView === 'Regulatory Reports' ? (
                <RegulatoryReports />
              ) : activeView === 'Custom Report Builder' ? (
                <CustomReportBuilder />
              ) : activeView === 'Scheduled Reports' ? (
                <ScheduledReports />
              ) : activeView === 'All Notifications' ? (
                <AllNotifications />
              ) : activeView === 'System Alerts' ? (
                <SystemAlerts />
              ) : activeView === 'Customer Alerts' ? (
                <CustomerAlerts />
              ) : activeView === 'Compliance Alerts' ? (
                <ComplianceAlerts />
              ) : activeView === 'Alert Templates' ? (
                <AlertTemplates />
              ) : activeView === 'Notification Settings' ? (
                <NotificationSettings />
              ) : (
                <div className="p-4">
                  <h1 className="text-2xl font-bold mb-3 text-slate-800 dark:text-white">{activeView}</h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">This section is under development.</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </DashboardLoader>
  );
}

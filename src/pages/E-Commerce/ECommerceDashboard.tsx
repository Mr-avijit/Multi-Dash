import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SidebarCard, ECOMMERCE_MENU } from './SidebarCard';
import { Header } from './Header';
import { Overview } from './Overview';
import { SalesAnalytics } from './SalesAnalytics';
import { RevenueReports } from './RevenueReports';
import { TrafficInsights } from './TrafficInsights';
import { ActivityLogs } from './ActivityLogs';
import { AllProducts } from './AllProducts';
import { AddProduct } from './AddProduct';
import { Categories } from './Categories';
import { Brands } from './Brands';
import { Attributes } from './Attributes';
import { Variants } from './Variants';
import { Inventory } from './Inventory';
import { CustomerReviews } from './CustomerReviews';
import { BulkUpload } from './BulkUpload';
import { OrderOverview } from './OrderOverview';
import { OrderManage } from './OrderManage';
import { CustomersOverview } from './CustomersOverview';
import { CustomerGroups } from './CustomerGroups';
import { LoyaltyProgram } from './LoyaltyProgram';
import { CustomerWallet } from './CustomerWallet';
import { SupportTickets } from './SupportTickets';
import { BlockedCustomers } from './BlockedCustomers';
import { CustomerManage } from './CustomerManage';
import { PaymentOverview } from './PaymentOverview';
import { Transactions } from './Transactions';
import { PaymentMethods } from './PaymentMethods';
import { PaymentGateways } from './PaymentGateways';
import { Refunds } from './Refunds';
import { Payouts } from './Payouts';
import { PaymentLogs } from './PaymentLogs';

import { ShippingOverview } from './ShippingOverview';
import { ShippingMethods } from './ShippingMethods';
import { ShippingZones } from './ShippingZones';
import { DeliveryCharges } from './DeliveryCharges';
import { CourierPartners } from './CourierPartners';
import { Tracking } from './Tracking';
import { ReturnManagement } from './ReturnManagement';

import { MarketingOverview } from './MarketingOverview';
import { Coupons } from './Coupons';
import { DiscountCampaigns } from './DiscountCampaigns';
import { FlashSales } from './FlashSales';
import { EmailCampaigns } from './EmailCampaigns';
import { SMSCampaigns } from './SMSCampaigns';
import { PushNotifications } from './PushNotifications';
import { AffiliateProgram } from './AffiliateProgram';
import { SEOTools } from './SEOTools';

import { AnalyticsOverview } from './AnalyticsOverview';
import { SalesReports } from './SalesReports';
import { ProductReports } from './ProductReports';
import { CustomerReports } from './CustomerReports';
import { TaxReports } from './TaxReports';
import { ProfitAndLoss } from './ProfitAndLoss';
import { ExportReports } from './ExportReports';

import { UserOverview } from './UserOverview';
import { StaffMembers } from './StaffMembers';
import { RolePermissions } from './RolePermissions';
import { UserActivity } from './UserActivity';
import { LoginHistory } from './LoginHistory';

// Finance Imports
import { RevenueSummary } from './RevenueSummary';
import { Expenses } from './Expenses';
import { TaxManagement } from './TaxManagement';
import { CommissionManagement } from './CommissionManagement';
import { SettlementReports } from './SettlementReports';

// CMS Imports
import { MediaLibrary } from './MediaLibrary';
import { Banners } from './Banners';
import { FAQs } from './FAQs';
import { Announcements } from './Announcements';

// Support Imports
import { SupportOverview } from './SupportOverview';
import { HelpCenter } from './HelpCenter';
import { Documentation } from './Documentation';
import { ContactSupport } from './ContactSupport';
import { RaiseTicket } from './RaiseTicket';

import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { SearchPopup } from '@/components/ui/search-popup';
import { BackToHomeButton } from '@/components/ui/back-to-home-button';
import { DashboardLoader } from '@/components/ui/dashboard-loader';
import { userPrefs } from '@/lib/userPrefs';

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const VIEW_MAP = new Map<string, string>();
ECOMMERCE_MENU.forEach(item => {
  if (item.submenu) {
    item.submenu.forEach(sub => VIEW_MAP.set(slugify(sub), sub));
  } else {
    VIEW_MAP.set(slugify(item.label), item.label);
  }
});

export default function ECommerceDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarLocked, setIsSidebarLocked] = useState(() => !userPrefs.getSidebarCollapsed());
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => userPrefs.getDarkMode());
  const [isSearchPopupOpen, setIsSearchPopupOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const pathParts = location.pathname.split('/').filter(Boolean);
  const ecommerceIndex = pathParts.indexOf('ecommerce');
  let slug = '';
  if (ecommerceIndex !== -1 && ecommerceIndex + 1 < pathParts.length) {
    slug = pathParts[ecommerceIndex + 1];
  }

  const activeView = slug ? VIEW_MAP.get(slug) : null;
  const isInvalidRoute = slug && !activeView;

  useEffect(() => {
    if (!slug) {
      navigate('/ecommerce/overview' + window.location.search, { replace: true });
    }
  }, [slug, navigate]);

  const handleNavigate = (view: string) => {
    navigate(`/ecommerce/${slugify(view)}${window.location.search}`);
  };

  const isDesktopSidebarCollapsed = !isSidebarLocked && !isSidebarHovered;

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

  const viewText = new URLSearchParams(window.location.search).get('view') || 'E-Commerce';

  return (
    <DashboardLoader name="E-Commerce" themeColor="15 80% 50%">
      <div className="min-h-screen lg:h-screen lg:overflow-hidden px-4 pt-4 pb-4 md:p-6 lg:p-8 font-sans transition-colors duration-300">
        <div className="flex flex-col lg:flex-row gap-6 max-w-[1600px] mx-auto lg:h-full">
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
              onNavigate={handleNavigate}
              activeView={activeView || ''}
            />
          </aside>

          <main className="flex-1 flex flex-col min-w-0 h-full relative">
            <div className="shrink-0 z-10 relative">
              <Header
                isOpen={isMobileMenuOpen}
                onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                isDarkMode={isDarkMode}
                toggleTheme={() => setIsDarkMode(!isDarkMode)}
                activeView={viewText}
              />
            </div>

            <AnimatePresence>
              {isMobileMenuOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-30 lg:hidden"
                  />
                  <motion.div
                    ref={sidebarRef}
                    initial={{ x: '-100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '-100%', opacity: 0 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed top-[110px] left-6 w-64 bottom-6 z-40 lg:hidden"
                  >
                    <SidebarCard
                      className="shadow-2xl border border-slate-100 dark:border-neutral-800 h-full"
                      isDarkMode={isDarkMode}
                      toggleTheme={() => setIsDarkMode(!isDarkMode)}
                      onSearchClick={handleSearchClick}
                      onNavigate={(view) => {
                        handleNavigate(view);
                        setIsMobileMenuOpen(false);
                      }}
                      activeView={activeView || ''}
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <SearchPopup isOpen={isSearchPopupOpen} onClose={() => setIsSearchPopupOpen(false)} />

            <div className="flex-1 overflow-y-auto pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${slug}-${isDarkMode}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  {!slug ? null : isInvalidRoute ? (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center mb-4 text-slate-500">
                        <span className="text-3xl">404</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Page Not Found</h2>
                      <p className="text-slate-500 dark:text-slate-400 max-w-md">
                        The route <span className="font-mono bg-slate-100 dark:bg-neutral-900 px-1 py-0.5 rounded">{slug}</span> does not exist.
                      </p>
                      <button
                        onClick={() => navigate('/ecommerce/overview' + window.location.search)}
                        className="mt-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                      >
                        Back to Overview
                      </button>
                    </div>
                  ) : activeView === 'Overview' ? (
                    <Overview />
                  ) : activeView === 'Sales Analytics' ? (
                    <SalesAnalytics />
                  ) : activeView === 'Revenue Reports' ? (
                    <RevenueReports />
                  ) : activeView === 'Traffic Insights' ? (
                    <TrafficInsights />
                  ) : activeView === 'All Products' ? (
                    <AllProducts />
                  ) : activeView === 'Add New Product' ? (
                    <AddProduct />
                  ) : activeView === 'Categories' ? (
                    <Categories onNavigate={handleNavigate} />
                  ) : activeView === 'Brands' ? (
                    <Brands onNavigate={handleNavigate} />
                  ) : activeView === 'Attributes' ? (
                    <Attributes onNavigate={handleNavigate} />
                  ) : activeView === 'Variants' ? (
                    <Variants onNavigate={handleNavigate} />
                  ) : activeView === 'Inventory' ? (
                    <Inventory onNavigate={handleNavigate} />
                  ) : activeView === 'Customer Review' ? (
                    <CustomerReviews onNavigate={handleNavigate} />
                  ) : activeView === 'Bulk Upload' ? (
                    <BulkUpload onNavigate={handleNavigate} />
                  ) : activeView === 'Order Overview' ? (
                    <OrderOverview onNavigate={handleNavigate} />
                  ) : activeView === 'Order Manage' ? (
                    <OrderManage onNavigate={handleNavigate} />
                  ) : activeView === 'Customers Overview' ? (
                    <CustomersOverview onNavigate={handleNavigate} />
                  ) : activeView === 'Customer Manage' ? (
                    <CustomerManage onNavigate={handleNavigate} />
                  ) : activeView === 'Customer Groups' ? (
                    <CustomerGroups />
                  ) : activeView === 'Loyalty Program' ? (
                    <LoyaltyProgram />
                  ) : activeView === 'Wallet' ? (
                    <CustomerWallet />
                  ) : activeView === 'Support Tickets' ? (
                    <SupportTickets />
                  ) : activeView === 'Blocked Customers' ? (
                    <BlockedCustomers />
                  ) : activeView === 'Payment Overview' ? (
                    <PaymentOverview onNavigate={handleNavigate} />
                  ) : activeView === 'Transactions' ? (
                    <Transactions onNavigate={handleNavigate} />
                  ) : activeView === 'Payment Methods' ? (
                    <PaymentMethods />
                  ) : activeView === 'Payment Gateways' ? (
                    <PaymentGateways />
                  ) : activeView === 'Refunds' ? (
                    <Refunds />
                  ) : activeView === 'Payouts' ? (
                    <Payouts />
                  ) : activeView === 'Payment Logs' ? (
                    <PaymentLogs />
                  ) : activeView === 'Shipping Overview' ? (
                    <ShippingOverview />
                  ) : activeView === 'Shipping Methods' ? (
                    <ShippingMethods />
                  ) : activeView === 'Shipping Zones' ? (
                    <ShippingZones />
                  ) : activeView === 'Delivery Charges' ? (
                    <DeliveryCharges />
                  ) : activeView === 'Courier Partners' ? (
                    <CourierPartners />
                  ) : activeView === 'Tracking' ? (
                    <Tracking />
                  ) : activeView === 'Return Management' ? (
                    <ReturnManagement />
                  ) : activeView === 'Marketing Overview' ? (
                    <MarketingOverview />
                  ) : activeView === 'Coupons' ? (
                    <Coupons />
                  ) : activeView === 'Discount Campaigns' ? (
                    <DiscountCampaigns />
                  ) : activeView === 'Flash Sales' ? (
                    <FlashSales />
                  ) : activeView === 'Email Campaigns' ? (
                    <EmailCampaigns />
                  ) : activeView === 'SMS Campaigns' ? (
                    <SMSCampaigns />
                  ) : activeView === 'Push Notifications' ? (
                    <PushNotifications />
                  ) : activeView === 'Affiliate Program' ? (
                    <AffiliateProgram />
                  ) : activeView === 'SEO Tools' ? (
                    <SEOTools />
                  ) : activeView === 'Analytics Overview' ? (
                    <AnalyticsOverview />
                  ) : activeView === 'Sales Reports' ? (
                    <SalesReports />
                  ) : activeView === 'Product Reports' ? (
                    <ProductReports />
                  ) : activeView === 'Customer Reports' ? (
                    <CustomerReports />
                  ) : activeView === 'Tax Reports' ? (
                    <TaxReports />
                  ) : activeView === 'Profit & Loss' ? (
                    <ProfitAndLoss />
                  ) : activeView === 'Export Reports' ? (
                    <ExportReports />
                  ) : activeView === 'Media Library' ? (
                    <MediaLibrary />
                  ) : activeView === 'Banners' ? (
                    <Banners />
                  ) : activeView === 'FAQs' ? (
                    <FAQs />
                  ) : activeView === 'Announcements' ? (
                    <Announcements />
                  ) : activeView === 'User Overview' ? (
                    <UserOverview />
                  ) : activeView === 'Staff Members' ? (
                    <StaffMembers />
                  ) : activeView === 'Role Permissions' ? (
                    <RolePermissions />
                  ) : activeView === 'User Activity' ? (
                    <UserActivity />
                  ) : activeView === 'Activity Logs' ? (
                    <ActivityLogs />
                  ) : activeView === 'Login History' ? (
                    <LoginHistory />
                  ) : activeView === 'Revenue Summary' ? (
                    <RevenueSummary />
                  ) : activeView === 'Expenses' ? (
                    <Expenses />
                  ) : activeView === 'Tax Management' ? (
                    <TaxManagement />
                  ) : activeView === 'Commission Management' ? (
                    <CommissionManagement />
                  ) : activeView === 'Settlement Reports' ? (
                    <SettlementReports />
                  ) : activeView === 'Support Overview' ? (
                    <SupportOverview />
                  ) : activeView === 'Help Center' ? (
                    <HelpCenter />
                  ) : activeView === 'Documentation' ? (
                    <Documentation />
                  ) : activeView === 'Contact Support' ? (
                    <ContactSupport />
                  ) : activeView === 'Raise Ticket' ? (
                    <RaiseTicket />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center mb-4">
                        <span className="text-3xl">🚧</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{activeView}</h2>
                      <p className="text-slate-500 dark:text-slate-400 max-w-md">
                        This page is currently under construction. Please check back later or navigate to the Dashboard Overview.
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </DashboardLoader>
  );
}

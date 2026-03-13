/**
 * menuRegistry.ts
 *
 * Central lookup: maps card location names → their sidebar menu arrays.
 * Data is sourced directly from each dashboard's SidebarCard (single source of truth).
 * Nothing is duplicated or stored here — this file only re-exports & maps.
 */

import { ECOMMERCE_MENU } from '@/pages/E-Commerce/SidebarCard';
import { FINANCE_MENU } from '@/pages/Finance-Banking/SidebarCard';
import { CRYPTO_MENU } from '@/pages/Crypto-Trading/SidebarCard';

export type MenuItem = {
    id: string;
    label: string;
    icon?: React.ReactNode;
    submenu?: string[];
};

// ── Lightweight menus for dashboards that don't have a full menu exported yet ──

const SAAS_MENU: MenuItem[] = [
    { id: 'overview', label: 'Overview', submenu: ['Dashboard', 'KPIs', 'Revenue Overview'] },
    { id: 'mrr', label: 'MRR & ARR', submenu: ['MRR Trends', 'ARR Forecast', 'Expansion MRR'] },
    { id: 'churn', label: 'Churn Analysis', submenu: ['Churn Rate', 'At-Risk Accounts', 'Cohort Analysis'] },
    { id: 'users', label: 'User Growth', submenu: ['New Signups', 'Active Users', 'Retention'] },
    { id: 'billing', label: 'Billing', submenu: ['Subscriptions', 'Invoices', 'Payment Methods'] },
    { id: 'reports', label: 'Reports', submenu: ['Revenue Report', 'Usage Report', 'Export'] },
    { id: 'settings', label: 'Settings', submenu: ['General', 'Integrations', 'Security'] },
];

const HR_MENU: MenuItem[] = [
    { id: 'overview', label: 'Overview', submenu: ['Dashboard', 'Headcount', 'Org Chart'] },
    { id: 'employees', label: 'Employees', submenu: ['All Employees', 'Add Employee', 'Departments', 'Job Titles'] },
    { id: 'attendance', label: 'Attendance', submenu: ['Daily Attendance', 'Leaves', 'Holidays', 'Overtime'] },
    { id: 'payroll', label: 'Payroll', submenu: ['Run Payroll', 'Salary Slips', 'Tax Deductions', 'Payroll Reports'] },
    { id: 'recruit', label: 'Recruitment', submenu: ['Job Postings', 'Applications', 'Interviews', 'Offers'] },
    { id: 'perf', label: 'Performance', submenu: ['Reviews', 'Goals', 'Feedback', '360° Appraisal'] },
    { id: 'settings', label: 'Settings', submenu: ['General', 'Permissions', 'Notifications'] },
];

const EDU_MENU: MenuItem[] = [
    { id: 'overview', label: 'Overview', submenu: ['Dashboard', 'Enrollment Stats', 'Completion Rate'] },
    { id: 'courses', label: 'Courses', submenu: ['All Courses', 'Add Course', 'Categories', 'Curriculum'] },
    { id: 'students', label: 'Students', submenu: ['All Students', 'Enrollment', 'Progress', 'Certificates'] },
    { id: 'instructors', label: 'Instructors', submenu: ['All Instructors', 'Add Instructor', 'Assignments'] },
    { id: 'assessments', label: 'Assessments', submenu: ['Quizzes', 'Assignments', 'Grades', 'Feedback'] },
    { id: 'reports', label: 'Reports', submenu: ['Completion Reports', 'Engagement', 'Revenue'] },
    { id: 'settings', label: 'Settings', submenu: ['General', 'Payments', 'Notifications'] },
];

const PROJECT_MENU: MenuItem[] = [
    { id: 'overview', label: 'Overview', submenu: ['Dashboard', 'Project Summary', 'Timeline'] },
    { id: 'tasks', label: 'Tasks', submenu: ['All Tasks', 'My Tasks', 'Backlog', 'Kanban Board'] },
    { id: 'sprints', label: 'Sprints', submenu: ['Active Sprint', 'Sprint Planning', 'Sprint Review', 'Velocity'] },
    { id: 'roadmap', label: 'Roadmap', submenu: ['Product Roadmap', 'Milestones', 'Releases'] },
    { id: 'team', label: 'Team', submenu: ['Members', 'Workload', 'Time Tracking'] },
    { id: 'reports', label: 'Reports', submenu: ['Burn-down Chart', 'Velocity Chart', 'Team Reports'] },
    { id: 'settings', label: 'Settings', submenu: ['General', 'Integrations', 'Permissions'] },
];

const MARKETING_MENU: MenuItem[] = [
    { id: 'overview', label: 'Overview', submenu: ['Dashboard', 'Campaign Summary', 'Funnel'] },
    { id: 'campaigns', label: 'Campaigns', submenu: ['All Campaigns', 'Create Campaign', 'A/B Tests', 'Email Campaigns'] },
    { id: 'leads', label: 'Leads', submenu: ['All Leads', 'Lead Scoring', 'Lead Sources', 'Pipeline'] },
    { id: 'content', label: 'Content', submenu: ['Blog Posts', 'Landing Pages', 'Social Media', 'SEO'] },
    { id: 'analytics', label: 'Analytics', submenu: ['Traffic', 'Conversion Rate', 'Attribution', 'ROI'] },
    { id: 'automation', label: 'Automation', submenu: ['Workflows', 'Triggers', 'Email Sequences'] },
    { id: 'settings', label: 'Settings', submenu: ['General', 'Integrations', 'Notifications'] },
];

// ── Registry map: card.location → menu array ──────────────────────────────────

export const MENU_REGISTRY: Record<string, MenuItem[]> = {
    'E-Commerce': ECOMMERCE_MENU as MenuItem[],
    'Finance & Banking': FINANCE_MENU as MenuItem[],
    'Crypto / Trading': CRYPTO_MENU as MenuItem[],
    'SaaS Analytics': SAAS_MENU,
    'HR & Workforce': HR_MENU,
    'Education / LMS': EDU_MENU,
    'Project Mgmt': PROJECT_MENU,
    'Marketing': MARKETING_MENU,
};

export function getMenuForCard(location: string): MenuItem[] {
    return MENU_REGISTRY[location] ?? [];
}

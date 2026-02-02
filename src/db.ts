import Dexie, { Table } from 'dexie';
import { Task, User, LeaveRequest, Holiday, AttendanceRecord, Notification, Idea, Project, Team, Lead, Contact, Company, Product, Quotation, Activity, CompanyLink, SupportTicket, ActivityLog, Wallet, Transaction, SubscriptionPlan, AIUsageLog } from './types';

// export class TaskHubDatabase extends Dexie { ... }
/*
export class TaskHubDatabase extends Dexie {
    tasks!: Table<Task>;
    users!: Table<User>;
    // ...
}
*/

// Dummy db object to prevent import errors during refactoring
// We will replace usage of this object with API calls
export const db = {
    tasks: {},
    users: {},
    leaves: {},
    holidays: {},
    attendance: {},
    notifications: {},
    ideas: {},
    projects: {},
    teams: {},
    leads: {},
    contacts: {},
    companies: {},
    products: {},
    quotations: {},
    activities: {},
    companyLinks: {},
    supportTickets: {},
    activityLogs: {},
    wallets: {},
    transactions: {},
    subscriptionPlans: {},
    aiUsageLogs: {}
} as any;

export const seedDatabase = async () => {
    // Seed is now handled server-side via /bulk endpoints
    console.log("Seeding is handled by server/seed.cjs");
};

export const createNotification = async (notification: Omit<Notification, 'id' | 'createdAt' | 'isRead'>) => {
    // Forward to API
    // This function will need to be refactored or moved to api.ts
    console.error("createNotification called - use API instead");
    return {} as Notification;
};




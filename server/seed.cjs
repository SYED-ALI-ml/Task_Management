const { create, bulkCreate, initDatabase, db, TABLES } = require('./db.cjs');

initDatabase();

const mockUsers = [
    { id: "u1", name: "You", email: "you@example.com", role: "Admin" },
    { id: "u2", name: "Snehasish", email: "snehasish@example.com", role: "Designer" },
    { id: "u3", name: "Team Lead", email: "lead@example.com", role: "Manager" },
    { id: "u4", name: "Backend Dev", email: "backend@example.com", role: "Developer" },
    { id: "u5", name: "Frontend Dev", email: "frontend@example.com", role: "Developer" }
];

const mockProjects = [
    {
        id: "proj1",
        name: "CRM System v2.0",
        description: "Complete redesign of the CRM system with modern features and improved UX",
        createdBy: "u1",
        createdAt: new Date("2024-11-01").toISOString(),
        updatedAt: new Date("2024-11-01").toISOString(),
        teams: ["team1", "team2"],
        status: "active"
    },
    {
        id: "proj2",
        name: "Mobile Application",
        description: "Native mobile app for iOS and Android",
        createdBy: "u1",
        createdAt: new Date("2024-11-15").toISOString(),
        updatedAt: new Date("2024-11-15").toISOString(),
        teams: ["team3"],
        status: "active"
    }
];

const mockTeams = [
    {
        id: "team1",
        name: "Frontend Team",
        projectId: "proj1",
        members: ["u2", "u5"],
        leadId: "u3",
        createdAt: new Date("2024-11-02").toISOString(),
        updatedAt: new Date("2024-11-02").toISOString()
    },
    {
        id: "team2",
        name: "Backend Team",
        projectId: "proj1",
        members: ["u4"],
        leadId: "u3",
        createdAt: new Date("2024-11-02").toISOString(),
        updatedAt: new Date("2024-11-02").toISOString()
    },
    {
        id: "team3",
        name: "Mobile Dev Team",
        projectId: "proj2",
        members: ["u5", "u4"],
        leadId: "u3",
        createdAt: new Date("2024-11-16").toISOString(),
        updatedAt: new Date("2024-11-16").toISOString()
    }
];

const mockTasks = [
    {
        id: "1",
        title: "Design CRM Dashboard",
        description: "Create a modern and intuitive dashboard interface for the CRM system with task management capabilities.",
        status: "in-progress",
        priority: "high",
        projectId: "proj1",
        teamId: "team1",
        assignedTo: "u2",
        assignedToName: "Snehasish",
        createdBy: "u1",
        dueDate: "2024-12-15",
        createdAt: new Date("2024-11-28").toISOString(),
        followUps: [
            {
                id: "f1",
                content: "Initial wireframes are ready for review.",
                author: mockUsers[1],
                createdAt: new Date("2024-11-29").toISOString()
            }
        ]
    },
    {
        id: "2",
        title: "Implement API Endpoints",
        description: "Build RESTful API endpoints for user authentication and task management.",
        status: "pending",
        priority: "high",
        projectId: "proj1",
        teamId: "team2",
        assignedTo: "u4",
        assignedToName: "Backend Dev",
        createdBy: "u3",
        dueDate: "2024-12-20",
        createdAt: new Date("2024-11-27").toISOString(),
        followUps: []
    },
    {
        id: "3",
        title: "Setup Database Schema",
        description: "Design and implement the database structure for tasks, users, and company data.",
        status: "completed",
        priority: "urgent",
        projectId: "proj1",
        teamId: "team2",
        assignedTo: "u4",
        assignedToName: "Backend Dev",
        createdBy: "u1",
        dueDate: "2024-11-10",
        createdAt: new Date("2024-11-05").toISOString(),
        followUps: []
    },
    {
        id: "4",
        title: "iOS App Foundation",
        description: "Set up iOS project structure and basic navigation",
        status: "in-progress",
        priority: "medium",
        projectId: "proj2",
        teamId: "team3",
        assignedTo: "u5",
        assignedToName: "Frontend Dev",
        createdBy: "u1",
        dueDate: "2024-12-10",
        createdAt: new Date("2024-11-20").toISOString(),
        followUps: []
    }
];

async function seed() {
    console.log('Seeding...');

    // Helper to wrap bulkCreate in Promise
    const seedTable = (table, items) => {
        return new Promise((resolve, reject) => {
            bulkCreate(table, items, (err) => {
                if (err) reject(err);
                else resolve();
            });
        });
    }

    try {
        await seedTable('users', mockUsers);
        await seedTable('projects', mockProjects);
        await seedTable('teams', mockTeams);
        await seedTable('tasks', mockTasks);
        console.log('Seeding complete!');
    } catch (err) {
        console.error('Seeding failed:', err);
    }
}

// Allow time for DB init
setTimeout(seed, 1000);

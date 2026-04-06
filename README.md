# Finance Data Processing and Access Control Backend

This project is a backend system for a finance dashboard application. It is designed to manage financial records, user roles, access control, and dashboard-level summary analytics through a clean and maintainable API layer.

The goal of this backend is to demonstrate practical backend design, business logic handling, data modeling, validation, and role-based authorization.

---

## Objective

This backend was built for an assignment focused on:

- API design
- Data modeling
- Business logic implementation
- Role-based access control
- Maintainable backend architecture

It supports the storage and management of financial entries, user roles, permissions, and summary analytics for a dashboard interface.

---

## Features

- User management with role assignment
- Role-based access control
- Financial record CRUD operations
- Filtering records by date, category, and type
- Dashboard summary APIs
- Secure authentication using JWT
- Persistent data storage using a database

---

## Tech Stack

- **Backend:** Node.js, TypeScript
- **Framework:** Express.js
- **API Style:** GraphQL with Apollo Server
- **Authentication:** JWT
- **Database:** MongoDB **
- **ORM / ODM:** Mongoose **

---

## Core Modules

### 1. User and Role Management
The system supports:

- Creating users
- Updating user status
- Assigning roles
- Restricting actions based on permissions

Roles can include:

- **Viewer**: Can only view dashboard data
- **Analyst**: Can view records and access summaries
- **Admin**: Can create, update, delete, and manage users/records

---

### 2. Financial Records Management
The backend supports financial entries such as transactions.

Each record can include:

- Amount
- Type (`income` or `expense`)
- Category
- Date
- Notes / description

Supported operations:

- Create record
- View records
- Update record
- Delete record
- Filter records by type, category, or date range

---

### 3. Dashboard Summary APIs
The backend provides aggregated data for dashboard use, such as:

- Total income
- Total expenses
- Net balance
- Category-wise totals
- Recent transactions
- Monthly trends

These summary endpoints are designed to support fast dashboard rendering and meaningful analytics.

---

### 4. Access Control Logic
Access control is enforced at the backend level.

Examples:

- A **Viewer** cannot create, update, or delete records
- An **Analyst** can view records and dashboard summaries
- An **Admin** can fully manage records and users

This is implemented using middleware / guards / resolver-level checks depending on the architecture.

---

### 5. Validation and Error Handling
The backend includes handling for:

- Invalid input
- Missing required fields
- Unauthorized actions
- Invalid record updates or deletions
- Proper HTTP / GraphQL error responses

This ensures the application behaves predictably in real usage.

---


## API / GraphQL Capabilities

The backend includes operations for:

- Authentication
- User management
- Record creation and editing
- Record listing and filtering
- Access-controlled queries and mutations

---


# WAAMS (Workspace Attendance & Access Management System)

## 🎯 Goals and Objectives

**Primary Goal:** Build a portfolio-class, enterprise-grade full-stack web application that allows users to create workspaces, manage roles, and track employee attendance securely.

**Objectives:**

1. **Master Fullstack Architecture:** Implement a scalable Monorepo structure using `pnpm` workspaces, sharing resources (like Zod validation schemas) between the client and server.
2. **Enterprise Security:** Utilize Defense in Depth. Implement strict frontend and backend validation, password hashing, and secure session management using JWTs stored in HTTP-Only cookies.
3. **Modern UI/UX:** Create a clean, responsive, and accessible user interface using Next.js, Tailwind CSS, and Shadcn UI.
4. **Robust Database Management:** Use PostgreSQL with Prisma ORM for type-safe database queries and schema migrations.

---

## 🛠️ Product Requirements Document (PRD)

### Tech Stack

* **Frontend:** Next.js (App Router), React, Tailwind CSS, Shadcn UI, `react-hook-form`.
* **Backend:** Node.js, Express.js.
* **Database:** PostgreSQL, Prisma ORM.
* **Validation & Types:** Zod, TypeScript (Shared `@waams/shared` workspace package).
* **Authentication:** JWT (JSON Web Tokens) via HTTP-Only Cookies, bcrypt.
* **Package Manager:** `pnpm` (Monorepo Setup).

### Core Features

1. **Authentication & Authorization:**
    * User Registration & Login.
    * Secure Session Management (HTTP-Only Cookies).
    * Protected Routes (Next.js Middleware & Express Middleware).
2. **Workspace Management:**
    * Create, Read, Update, Delete (CRUD) Workspaces.
    * Join Workspaces via invite codes/links.
    * Role-Based Access Control (RBAC): Admin vs. Employee.
3. **Attendance Tracking:**
    * Clock-in / Clock-out functionality.
    * Daily attendance logs with timestamps.
    * Admin dashboard to view all employee attendance records.

---

## 📊 Current Progress Phase

### ✅ Phase 1: Project Setup & Architecture (Completed)

- [x] Node/Express backend setup.
* [x] Local PostgreSQL & Prisma setup.
* [x] Monorepo configuration (`pnpm-workspace.yaml`).
* [x] Shared Zod schemas package (`@waams/shared`).
* [x] Next.js & Shadcn UI initialization.

### ✅ Phase 2: User Registration Flow (Completed)

- [x] Shadcn UI signup form with `react-hook-form`.
* [x] Client/Server Zod validation integration.
* [x] Password hashing & Database insertion.
* [x] UI state resets & router redirects on success.

### 🟡 Phase 3: Login & Session Security (Current / In Progress)

- [x] User Login UI setup.
* [ ] Backend JWT Generation & HTTP-Only Cookie implementation.
* [ ] Next.js Frontend Middleware for protected routes.
* [ ] Express Backend Middleware to verify JWTs on API routes.

### ⏳ Phase 4: Workspace Management (Pending)

- [ ] Prisma schema for Workspaces and User-Workspace relations.
* [ ] Express CRUD API routes for Workspaces.
* [ ] Next.js Dashboard UI for Workspaces.

### ⏳ Phase 5: Attendance System (Pending)

- [ ] Prisma schema for Attendance logs.
* [ ] Clock-in / Clock-out API endpoints.
* [ ] Role-based UI views (Admin vs Employee).

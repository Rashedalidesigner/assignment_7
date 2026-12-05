# CityCare --- City Complaint & Service Request Management Platform

A centralized digital platform that helps citizens report local issues,
request municipal services, and track progress while enabling city
departments to manage assignments, field operations, service-level
targets, and public accountability.

> **Project type:** Full-stack web application\
> **Domain:** Smart City / Civic Technology / Public Service Management\
> **Status:** In Development

------------------------------------------------------------------------

## Overview

CityCare is designed to improve communication between citizens and city
authorities. Citizens can submit complaints or service requests with
relevant categories, locations, descriptions, and supporting
attachments. The platform routes requests to the appropriate department,
supports staff and technician assignments, and provides status updates
throughout the resolution process.

Department teams can review incoming requests, investigate reported
issues, coordinate field work, and record resolution details. City
administrators can oversee users, departments, service categories,
locations, assignments, performance indicators, and platform activity
from a centralized dashboard.

The goal is to make municipal service delivery more organized,
transparent, traceable, and responsive.

## Key Objectives

-   Provide citizens with a simple way to report community issues and
    request city services.
-   Improve complaint routing through department and category-based
    workflows.
-   Make assignment and field-work progress visible to authorized users.
-   Support accountability through status history, audit records, and
    service-level tracking.
-   Give city management useful operational reports and dashboard
    insights.
-   Collect citizen feedback to help evaluate service quality.

## User Roles

  -----------------------------------------------------------------------
  Role                                Main responsibilities
  ----------------------------------- -----------------------------------
  **Citizen**                         Submit complaints and service
                                      requests, attach evidence, track
                                      progress, and provide feedback.

  **Department Staff**                Review requests, coordinate
                                      departmental work, update records,
                                      and manage assignments according to
                                      permissions.

  **Technician**                      View assigned field tasks,
                                      investigate issues, submit work
                                      updates, and report completion.

  **Department Manager**              Oversee department requests,
                                      coordinate staff and technicians,
                                      monitor progress, and review
                                      departmental performance.

  **City Admin**                      Manage platform-wide users,
                                      departments, categories, locations,
                                      assignments, settings, and reports.
  -----------------------------------------------------------------------

Role permissions are intended to keep each dashboard and workflow
focused on the responsibilities of that user.

## Core Features

### Citizen Services

-   Citizen registration and authentication.
-   Complaint and service-request submission.
-   Category and service-location selection.
-   Complaint descriptions and supporting attachments.
-   Complaint tracking and status visibility.
-   Resolution feedback.

### Complaint and Request Management

-   Centralized complaint and service-request records.
-   Categorization and location-based organization.
-   Department-oriented request routing.
-   Assignment tracking.
-   Status updates and resolution information.
-   Complaint history for traceability.

### Department Operations

-   Department-specific request management.
-   Staff and technician coordination.
-   Assignment and workload visibility.
-   Investigation and work-progress updates.
-   Resolution review and completion tracking.

### Technician Workflow

-   Technician profile and assigned-task views.
-   Access to relevant complaint and location details.
-   Work-status updates.
-   Investigation notes and completion reports.

### Administration

-   User and role management.
-   Department management.
-   Service-category management.
-   Service-location management.
-   Staff and technician management.
-   Assignment management.
-   Complaint and attachment oversight.
-   Feedback management.
-   Reports, analytics, and platform settings.

### Reporting and Accountability

-   Dashboard summaries and operational charts.
-   Complaint and service-request statistics.
-   Department and assignment visibility.
-   Service-level target monitoring.
-   Feedback and resolution tracking.
-   Activity history and audit-oriented records.

> Feature availability can vary while the project is under development.
> Update this section as each module is completed and tested.

## Typical Workflow

1.  **Submission:** A citizen creates a complaint or service request and
    provides its category, location, description, and optional evidence.
2.  **Review:** The request becomes available for authorized city or
    department personnel to review.
3.  **Department routing:** The request is directed to the responsible
    department based on the applicable category and routing rules.
4.  **Assignment:** An authorized staff member assigns the work to an
    appropriate staff member or technician.
5.  **Investigation:** The assigned team reviews the issue and records
    progress or field-work updates.
6.  **Resolution:** The responsible team records the resolution and
    updates the request status.
7.  **Feedback:** The citizen can review the outcome and submit
    feedback.

### Example Request Lifecycle

`SUBMITTED → UNDER_REVIEW → ASSIGNED → IN_PROGRESS → RESOLVED → CLOSED`

Additional states such as `REJECTED`, `CANCELLED`, or `REOPENED` may be
used where supported by the application workflow.

## Technology Stack

The project is built around a TypeScript-based web stack.

  Layer                  Technology
  ---------------------- ----------------------------------------------------
  Frontend               Next.js, React, TypeScript
  Styling and UI         Tailwind CSS, reusable UI components, Lucide icons
  Data fetching          TanStack Query
  Forms and validation   TanStack Form, Zod
  Backend                Node.js, Express.js, TypeScript
  Database               PostgreSQL
  ORM                    Prisma
  Authentication         JWT-based authentication with HTTP-only cookies
  Email                  Nodemailer
  File storage           Cloudinary (for supported uploaded assets)
  API communication      REST API

The exact dependencies and versions should be taken from the project's
package files.

## High-Level Architecture

``` text
┌───────────────────────────────┐
│         Next.js Client        │
│                               │
│ Citizen / Staff / Technician  │
│ Manager / Admin Dashboards    │
└───────────────┬───────────────┘
                │ REST API
                ▼
┌───────────────────────────────┐
│       Express.js Backend      │
│                               │
│ Auth • Users • Complaints     │
│ Departments • Assignments     │
│ Technicians • Reports         │
└───────────────┬───────────────┘
                │ Prisma ORM
                ▼
┌───────────────────────────────┐
│          PostgreSQL           │
│                               │
│ Users • Departments           │
│ Complaints • Locations        │
│ Assignments • Feedback        │
└───────────────────────────────┘

Supporting services:
- Nodemailer: email delivery
- Cloudinary: file and image storage
```

## Security and Access Control

The application is designed with security and role separation in mind:

-   Authentication using JWT-based sessions.
-   HTTP-only cookies for token storage.
-   Role-based access control for protected application areas.
-   Server-side authorization for protected operations.
-   Input validation for forms and API requests.
-   Email verification and password-recovery workflows.
-   Controlled access to uploaded files and administrative functions.

Security-sensitive permissions must always be enforced by the backend,
not only by hiding frontend navigation or pages.

## Main Application Areas

  -----------------------------------------------------------------------
  Area                                Purpose
  ----------------------------------- -----------------------------------
  Public website                      Introduces the platform and its
                                      services.

  Authentication                      Registration, login, email
                                      verification, and password
                                      recovery.

  Citizen dashboard                   Complaint submission, tracking, and
                                      feedback.

  Staff dashboard                     Department request handling and
                                      coordination.

  Technician dashboard                Assigned field tasks and work
                                      updates.

  Manager dashboard                   Department-level oversight and
                                      operational monitoring.

  Admin dashboard                     Platform-wide configuration and
                                      management.
  -----------------------------------------------------------------------

## Project Structure

The exact folder layout may evolve. A simplified architectural view is:

``` text
citycare/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   └── validation/
│
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   ├── middleware/
│   │   ├── config/
│   │   ├── utils/
│   │   └── app.ts
│   └── prisma/
│       └── schema.prisma
│
└── README.md
```

This is a conceptual structure, not a guarantee of the current
repository's exact paths.

## Getting Started

The following is a general setup outline. Use the actual scripts and
environment variable names defined in the frontend and backend package
files.

### Prerequisites

-   Node.js (compatible with the project's package dependencies)
-   npm, pnpm, or bun
-   PostgreSQL
-   Git

### 1. Clone the repository

``` bash
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_PROJECT_DIRECTORY>
```

### 2. Install dependencies

Install dependencies separately in the frontend and backend directories:

``` bash
cd frontend
npm install

cd ../backend
npm install
```

Use the package manager selected by your project if it differs from npm.

### 3. Configure environment variables

Create the required `.env` files based on the environment variables
referenced in the source code. Typical configuration may include:

``` env
# Backend example — use the exact names expected by your application
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
JWT_ACCESS_SECRET="replace-with-a-strong-secret"
JWT_REFRESH_SECRET="replace-with-a-strong-secret"
CLIENT_URL="http://localhost:3000"
```

Configure email and Cloudinary credentials if those integrations are
enabled. Never commit real secrets or production credentials to Git.

### 4. Prepare the database

Run the Prisma commands configured for the project. A typical
development workflow is:

``` bash
npx prisma generate
npx prisma migrate dev
```

Review the Prisma schema and migration instructions before running
database commands in production.

### 5. Start the applications

Start the backend and frontend using the scripts defined in their
respective `package.json` files. For example:

``` bash
# In the backend directory
npm run dev
```

``` bash
# In the frontend directory
npm run dev
```

Open the local frontend URL shown in the terminal.

## Configuration Notes

-   Keep frontend and backend environment variables separate.
-   Configure allowed frontend origins and cookie settings for each
    environment.
-   Use secure, HTTP-only cookies and HTTPS in production.
-   Set appropriate upload limits and validate uploaded file types.
-   Use strong secrets and rotate credentials when necessary.
-   Do not expose private environment variables through
    frontend-prefixed variables.

## Future Improvements

Potential areas for continued development include:

-   Interactive maps and more advanced location selection.
-   Automated department routing based on category and geographic area.
-   SLA alerts and escalation rules.
-   Real-time notifications for status and assignment changes.
-   Advanced analytics and exportable reports.
-   Improved accessibility and multilingual support.
-   Automated testing, CI/CD, and production monitoring.
-   Citizen satisfaction and department performance insights.

## Project Value

CityCare demonstrates how a full-stack application can bring multiple
public-service workflows into one coordinated system. It combines
citizen-facing service access with department operations, technician
task management, administrative controls, and reporting.

The project also provides practical experience with role-based
application design, REST API development, relational database modeling,
authentication, file uploads, form validation, and dashboard
development.

## Contributing

Contributions and suggestions are welcome. For significant changes:

1.  Create a feature branch.
2.  Keep changes focused and follow the existing code conventions.
3.  Test affected frontend and backend workflows.
4.  Update documentation when behavior or configuration changes.
5.  Submit a pull request with a clear description.

## License

No license has been specified yet. Add a `LICENSE` file before
distributing or reusing this project publicly.

------------------------------------------------------------------------

**CityCare --- Making city services easier to access, manage, and
improve.**

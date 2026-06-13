# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# Expense Tracker

## 1. Product Overview

### Product Vision

Expense Tracker is a web application that helps users manage their personal finances by tracking income and expenses, visualizing spending patterns, and maintaining financial records in a simple and user-friendly manner.

### Problem Statement

Many people struggle to understand where their money is being spent. Existing finance applications often contain unnecessary complexity. Users need a lightweight platform to record transactions, monitor spending, and gain financial insights.

### Proposed Solution

A web-based Expense Tracker that allows users to:

* Create an account
* Complete onboarding
* Add and manage expenses
* Add and manage income
* View financial summaries
* Analyze spending through charts
* Manage personal profile information

---

# 2. Target Users

### Primary Users

* College Students
* Working Professionals
* Freelancers

### User Goals

* Track daily expenses
* Track income sources
* Monitor account balance
* Understand spending habits

---

# 3. User Flow

### New User Flow

Welcome Page
→ Sign Up
→ Login
→ Onboarding
→ Dashboard

### Existing User Flow

Login
→ Dashboard

---

# 4. Functional Requirements

## Module 1: Authentication

### Features

#### User Registration

Fields:

* Full Name
* Email
* Password

Validation:

* Required fields
* Valid email format
* Password minimum 8 characters

#### User Login

Fields:

* Email
* Password

#### Forgot Password

User can reset password through a simple project-based reset flow.

#### Logout

User can securely log out from the application.

### Security

* Password Hashing using bcrypt
* JWT Authentication
* Protected Routes

---

## Module 2: User Onboarding

After first login, user completes onboarding.

### Fields

* Full Name
* Monthly Income
* Preferred Currency

### Purpose

Personalize dashboard information and user profile.

---

## Module 3: Dashboard

### Purpose

Provide a quick overview of the user's finances.

### Dashboard Components

#### Summary Cards

* Total Income
* Total Expenses
* Remaining Balance

#### Recent Transactions

Display latest income and expense records.

#### Quick Actions

* Add Expense
* Add Income

---

## Module 4: Expense Management (CRUD)

### Create Expense

Fields:

* Title
* Amount
* Category
* Date

Categories:

* Food
* Travel
* Shopping
* Bills
* Entertainment

### Read Expenses

View all expenses in a table format.

### Update Expense

User can edit:

* Title
* Amount
* Category
* Date

### Delete Expense

User can remove expense records.

---

## Module 5: Income Management (CRUD)

### Create Income

Fields:

* Source
* Amount
* Date

Examples:

* Salary
* Freelancing
* Allowance

### Read Income

View all income records.

### Update Income

Edit existing income records.

### Delete Income

Remove income records.

---

## Module 6: Analytics

### Purpose

Provide spending insights using visual reports.

### Charts

#### Pie Chart

Expense distribution by category.

#### Bar Chart

Monthly expense comparison.

### Analytics Data

* Category-wise Spending
* Monthly Spending Trends

---

## Module 7: Profile Management

### Features

View and update:

* Name
* Monthly Income
* Preferred Currency

### Change Password

Users can update their password.

---

# 5. Non-Functional Requirements

### Performance

* Dashboard loads within 2 seconds
* API response under 500ms

### Usability

* Mobile Responsive Design
* Clean UI
* Simple Navigation

### Security

* JWT Authentication
* Password Hashing
* Route Protection

---

# 6. Data Storage Strategy

No database will be used.

Application data will be stored in JSON files.

### Files

users.json

expenses.json

income.json

### Advantages

* Simple implementation
* Easy CRUD operations
* No database setup required
* Suitable for academic projects

---

# 7. API Requirements

## Authentication APIs

POST /signup

POST /login

POST /forgot-password

POST /logout

---

## Expense APIs

GET /expenses

POST /expenses

PUT /expenses/:id

DELETE /expenses/:id

---

## Income APIs

GET /income

POST /income

PUT /income/:id

DELETE /income/:id

---

## User APIs

GET /profile

PUT /profile

PUT /change-password

---

# 8. Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Axios
* Recharts

## Backend

* Node.js
* Express.js

## Authentication

* JWT
* bcrypt

## Storage

* JSON Files
* Node.js File System (fs)

## Version Control

* Git
* GitHub

## Deployment

Frontend:

* Vercel

Backend:

* Render

---

# 9. Project Pages

1. Welcome Page

2. Signup Page

3. Login Page

4. Onboarding Page

5. Dashboard

6. Expense Management Page

7. Income Management Page

8. Analytics Page

9. Profile Page

---

# 10. MVP Deliverables

✓ User Registration

✓ Login & Logout

✓ JWT Authentication

✓ Password Reset

✓ User Onboarding

✓ Dashboard

✓ Expense CRUD

✓ Income CRUD

✓ Analytics Charts

✓ Profile Management

✓ Responsive Design

✓ JSON-Based Data Storage

---

# Project Complexity

Level: Intermediate

Estimated Development Time:
5–7 Days

Architecture:
Frontend + Backend + JWT Authentication + File-Based Storage

Suitable For:

* College Project
* Resume Project
* Portfolio Project
* Mini SaaS Demonstration


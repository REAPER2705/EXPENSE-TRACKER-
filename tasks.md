
prompt 1 Using the existing project structure, implement the backend foundation.

Requirements:

1. Configure Express application in app.js
2. Configure server startup in server.js
3. Enable:
   - express.json()
   - cors()
   - environment variables

4. Create config/config.js

Variables:
- PORT
- JWT_SECRET
- TOKEN_EXPIRES_IN

5. Create utility:
- fileStorage.js

Functions:
- readJSON(filePath)
- writeJSON(filePath, data)

6. Create utility:
- generateId.js

7. Create utility:
- generateToken.js

8. Create middleware:
- errorMiddleware.js

9. Create health check route:

GET /api/health

Return:

{
  status: "success",
  message: "Expense Tracker API running"
}

Generate complete code.


prompt 2 :Implement Authentication Module.

Data Source:
data/users.json

Features:

Signup:
- name
- email
- password

Requirements:
- unique email validation
- hash password using bcrypt
- store user in users.json

Login:
- validate credentials
- generate JWT token

Logout:
- client-side token removal support

Files:
- authController.js
- authRoutes.js

Routes:

POST /api/auth/signup

POST /api/auth/login

POST /api/auth/logout

Generate complete implementation.

prompt3 Implement JWT Authentication Middleware.

File:
middleware/authMiddleware.js

Requirements:

1. Read JWT token from:

Authorization: Bearer <token>

2. Verify token

3. Attach authenticated user to req.user

4. Reject invalid tokens

5. Return proper error responses

Generate complete implementation.

prompt 4 :Implement Forgot Password functionality.

Data:
users.json

Route:

POST /api/auth/forgot-password

Request:

{
 email,
 newPassword
}

Requirements:

- find user by email
- hash new password
- update users.json
- return success response

Generate complete implementation.

propmpt5:Implement User Profile Module.

Store inside users.json:

{
 id,
 name,
 email,
 password,
 monthlyIncome,
 preferredCurrency
}

Protected Routes:

GET /api/profile

PUT /api/profile

PUT /api/profile/change-password

Requirements:

- JWT protected
- update monthly income
- update preferred currency
- update user name

Generate:
- profileController.js
- profileRoutes.js

prompt 6 : Implement Expense CRUD.

Data:
expenses.json

Schema:

{
 id,
 userId,
 title,
 amount,
 category,
 date
}

Categories:
- Food
- Travel
- Shopping
- Bills
- Entertainment

Protected Routes:

GET /api/expenses

POST /api/expenses

PUT /api/expenses/:id

DELETE /api/expenses/:id

Requirements:

- user can access only own expenses
- use UUID ids
- validate required fields

Generate complete implementation.

prompt 7:Implement Income CRUD.

Data:
income.json

Schema:

{
 id,
 userId,
 source,
 amount,
 date
}

Protected Routes:

GET /api/income

POST /api/income

PUT /api/income/:id

DELETE /api/income/:id

Requirements:

- user can access only own income records
- validate required fields
- use UUID ids

Generate complete implementation.

prompt 8:Implement Dashboard Module.

Create:

- controllers/dashboardController.js
- routes/dashboardRoutes.js

Protected Route:

GET /api/dashboard

Requirements:

1. Read data from:
   - expenses.json
   - income.json

2. Only use records belonging to req.user.id

3. Calculate:

totalIncome

totalExpenses

balance

(balance = totalIncome - totalExpenses)

4. Generate recentTransactions array.

Combine:
- latest expenses
- latest income

Sort by date descending.

Return only latest 5 records.

Response Format:

{
  totalIncome,
  totalExpenses,
  balance,
  recentTransactions
}

Register route in app.js.

Generate complete implementation.

prompt 9:Implement Analytics Module.

Create:

- controllers/analyticsController.js
- routes/analyticsRoutes.js

Protected Route:

GET /api/analytics

Requirements:

Read user expenses only.

Generate:

1. categoryBreakdown

Example:

{
  food: 1200,
  travel: 500,
  shopping: 800
}

2. monthlyExpenses

Group expenses by month.

Example:

{
  "2026-01": 500,
  "2026-02": 900
}

Requirements:

- Handle empty datasets
- Sort months chronologically
- Ignore records from other users

Register route in app.js.

Generate complete implementation.

           __frontend__

prompt 10 A:Implement the frontend foundation using the existing project structure.

Requirements:

1. Configure React Router.

2. Create route constants.

3. Create AppRouter.jsx.

4. Create ProtectedRoute.jsx.

Behavior:

If JWT token exists:
- allow access

If token missing:
- redirect to /login

5. Configure Axios instance.

File:

services/api.js

Requirements:

- baseURL from environment variable
- Authorization header automatically attached
- response interceptor for 401 errors

6. Configure AuthContext.

Store:

- user
- token
- login()
- logout()

Persist token using localStorage.

Generate complete implementation.

prompt 10B:Create application layout components.

Build:

Navbar.jsx
Sidebar.jsx
Card.jsx
Loader.jsx

Requirements:

Sidebar Navigation:

- Dashboard
- Expenses
- Income
- Analytics
- Profile
- Logout

Layout should be responsive.

Desktop:
Sidebar visible

Mobile:
Collapsible sidebar

Use Tailwind CSS.

Generate complete implementation.

prompt 10 C: Build Authentication Pages.

Pages:

SignupPage.jsx

LoginPage.jsx

ForgotPasswordPage.jsx

Requirements:

Signup:
- name
- email
- password

Login:
- email
- password

Forgot Password:
- email
- new password

Requirements:

- React Hook Form
- API integration
- Validation
- Loading state
- Error state
- Success messages

Store JWT token after login.

Redirect:

Login → Dashboard

Generate complete implementation.

prompt 11:Build DashboardPage.jsx and dashboard components.

Use API:

GET /api/dashboard

Response:

{
 totalIncome,
 totalExpenses,
 balance,
 recentTransactions
}

Requirements:

1. Create SummaryCard component.

Display:
- Total Income
- Total Expenses
- Balance

2. Create RecentTransactions component.

Display:
- Type (income/expense)
- Title or Source
- Amount
- Date

Show latest 5 transactions.

3. Create QuickActions component.

Buttons:

- Add Expense
- Add Income

Navigate to:
- /expenses
- /income

4. Dashboard Page Requirements:

- Loading state
- Error state
- Empty state

5. Responsive design.

6. Use Card component already created.

Generate complete implementation.

prompt 12:Build ExpensesPage and IncomePage.

Expense Features:

- ExpenseForm
- ExpenseTable

Income Features:

- IncomeForm
- IncomeTable

Requirements:

Expenses:

GET /api/expenses
POST /api/expenses
PUT /api/expenses/:id
DELETE /api/expenses/:id

Income:

GET /api/income
POST /api/income
PUT /api/income/:id
DELETE /api/income/:id

Features:

1. Create record
2. Edit record
3. Delete record
4. Confirmation dialog before delete
5. Loading state
6. Empty state
7. Validation messages

Use existing reusable components.

Generate complete implementation.

prompt 13: Build AnalyticsPage.jsx and analytics components.

API:

GET /api/analytics

Response:

{
 categoryBreakdown,
 monthlyExpenses
}

Requirements:

1. Create ExpensePieChart component.

Display:
- category distribution
- percentage labels
- legend

2. Create MonthlyBarChart component.

Display:
- monthly expense totals

3. Analytics Page:

- Loading state
- Error state
- Empty state

4. Use Recharts.

5. Responsive charts.

6. Use Card component.

Generate complete implementation.

prompt 14 :Build ProfilePage.jsx.

APIs:

GET /api/profile

PUT /api/profile

PUT /api/profile/change-password

Features:

1. View Profile

Display:
- Name
- Email
- Monthly Income
- Preferred Currency

2. Edit Profile

Update:
- Name
- Monthly Income
- Preferred Currency

3. Change Password

Fields:
- Current Password
- New Password
- Confirm Password

Requirements:

- Validation
- Success messages
- Error messages
- Loading state

Use existing reusable components.

Generate complete implementation.
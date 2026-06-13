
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

prompt 9:
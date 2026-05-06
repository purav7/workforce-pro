Workforce Pro – Backend API

A role-based workforce management backend built with Node.js, Express, and PostgreSQL.
The system supports authentication, employee management, and a full time-off request
approval workflow.

This project demonstrates real-world backend architecture, including JWT authentication,
role-based access control, validation, and business workflows.


FEATURES

Authentication & Authorization
- User registration and login
- JWT-based authentication
- Role-based access control (admin, manager, employee)
- Protected routes

Employee Management
- Create, update, delete employees (admin/manager only)
- List employees (authenticated users)

Time-Off Requests
- Employees can submit time-off requests
- Employees can view their own requests
- Admins/managers can view all requests
- Admins/managers can approve or deny requests
- Status transitions enforced (pending → approved/denied)

Developer & Production Ready
- PostgreSQL with Sequelize ORM
- Input validation using express-validator
- Centralized error handling
- Seed script for demo data
- Environment variable support


TECH STACK
- Node.js
- Express
- PostgreSQL
- Sequelize ORM
- JWT (jsonwebtoken)
- bcrypt
- express-validator
- nodemon


SETUP INSTRUCTIONS

1. Clone the repository
git clone <your-repo-url>
cd workforce-pro/backend

2. Install dependencies
npm install

3. Configure environment variables
Create a .env file based on .env.example:

PORT=5000
JWT_SECRET=your_secret_key
DB_HOST=localhost
DB_PORT=5432
DB_NAME=workforce_pro
DB_USER=your_username
DB_PASSWORD=

4. Make sure PostgreSQL is running
psql -l


RUNNING THE SERVER

Development mode:
npm run dev

Production mode:
npm start

Health check:
curl http://localhost:5000/health


SEED DEMO DATA

Run:
npm run seed

This creates:
- Admin user: admin@test.com / admin1234
- Employee user: employee@test.com / pass1234
- Sample employee record
- Approved time-off request


AUTHENTICATION

Login example:
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"admin1234"}'

The response includes a JWT token used for authenticated requests.


API ENDPOINTS

Auth
POST /api/auth/register
POST /api/auth/login

Employees
POST /api/employees            (admin/manager)
GET  /api/employees            (authenticated)
PUT  /api/employees/:id        (admin/manager)
DELETE /api/employees/:id      (admin/manager)

Time-Off Requests
POST /api/timeoff              (employee)
GET  /api/timeoff/mine         (employee)
GET  /api/timeoff              (admin/manager)
PUT  /api/timeoff/:id/status   (admin/manager)


ROLE-BASED ACCESS CONTROL

Employee:
- Create time-off requests
- View own requests

Admin / Manager:
- Manage employees
- View all time-off requests
- Approve or deny requests

Unauthorized access returns 403 Forbidden.


VALIDATION & ERROR HANDLING

- Input validation using express-validator
- Consistent error responses
- Centralized error handling middleware
- Proper HTTP status codes (400, 401, 403, 404, 500)


PROJECT STATUS

Backend complete
Production-style architecture
Hire-ready
Frontend (React) coming next


AUTHOR

Built by Purav Sidhu
Targeted for Junior Backend / Full-Stack Developer roles
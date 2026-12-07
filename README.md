Aurora CS Course Scheduler (Final Milestone)

CSC3700 Advanced Web Application Development, Fall 2026, Prof Lash.

A React app that displays the Aurora CS Developer Track course catalog, tracks which courses a student has completed, and shows which courses they are eligible to take next based on prerequisites. The data lives in MySQL. In the Final Milestone each student logs in with a real account (JWT), and sees only their own completion history.

The app runs as three programs at the same time:

| Program     | Folder         | Runs on               |
|-------------|----------------|-----------------------|
| AuthServer  | auth-server/   | http://localhost:3001 |
| NodeServer  | server/        | http://localhost:3002 |
| React app   | project root   | http://localhost:5173 |

The AuthServer handles register and login and signs JWT tokens. The NodeServer serves courses and completions and verifies the tokens. They share one secret (ACCESS_TOKEN_SECRET) through their .env files.


How to run

0. Check out the branch

git checkout milestone3


1. Generate the shared secret

Run this once and copy the output. It goes into BOTH .env files below.

node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"


2. Create auth-server/.env

Copy "auth-server/.env.example" to "auth-server/.env" and fill in the values:

ACCESS_TOKEN_SECRET=<the secret from step 1>
PORT=3001
DB_HOST=<from team sheet>
DB_USER=<from team sheet>
DB_PASSWORD=<from team sheet>
DB_NAME=<from team sheet>
CLIENT_ORIGIN=http://localhost:5173


3. Create server/.env

Copy "server/.env.example" to "server/.env" and fill in the values:

ACCESS_TOKEN_SECRET=<the SAME secret from step 1>
PORT=3002
DB_HOST=<from team sheet>
DB_USER=<from team sheet>
DB_PASSWORD=<from team sheet>
DB_NAME=<from team sheet>
CLIENT_ORIGIN=http://localhost:5173


4. Create .env in the project root (for React)

VITE_API_BASE_URL=http://localhost:3002
VITE_AUTH_URL=http://localhost:3001


5. Run the migration (once)

The database already has the M2 tables (courses, prerequisites, users, completions).
If it does not, run "server/sql/schema.sql" and then "server/sql/seed.sql" first.

Run "server/sql/migration.sql" once. It adds the password_hash column to the users table
(it does not drop any table):

mysql -h DB_HOST -u DB_USER -p DB_NAME < server/sql/migration.sql

You can also open the file in phpMyAdmin or WebStorm's Database tool and run it there.


6. Seed the users (from auth-server/)

cd auth-server
npm install
node util/seed.js

This creates student1, student2 and student3, all with the password "password123".
The passwords are stored as bcrypt hashes. Seeding deletes the old users first, so
the old M2 completions are removed too; every student starts with nothing completed.


7. Start the AuthServer (terminal 1)

cd auth-server
npm install
node server.js

You should see: AuthServer running on http://localhost:3001


8. Start the NodeServer (terminal 2)

cd server
npm install
npm run dev

You should see: Server running on http://localhost:3002


9. Start the React app (terminal 3, project root)

npm install
npm run dev

Open http://localhost:5173. You are sent to the Login page. Log in as student1 / password123.


Routes

| Server     | Route                     | Token needed? |
|------------|---------------------------|---------------|
| AuthServer | POST /register            | No            |
| AuthServer | POST /login               | No            |
| NodeServer | GET /api/courses          | No            |
| NodeServer | GET /api/courses/:id      | No            |
| NodeServer | POST /api/courses         | Yes           |
| NodeServer | PUT /api/courses/:id      | Yes           |
| NodeServer | DELETE /api/courses/:id   | Yes           |
| NodeServer | GET /api/completions      | Yes           |
| NodeServer | PUT /api/completions      | Yes           |

Without a token the protected routes return 401. With a bad or expired token they return 403.


Tests

"server/requests.http" has the 10 required test cases (register, login, and each protected
route with and without a token), plus a few extra checks. Start the AuthServer and the
NodeServer, open the file in WebStorm, and run the requests from top to bottom. Test 2 saves
the token so the later tests can use it.

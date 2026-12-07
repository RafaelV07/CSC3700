Aurora CS Course Scheduler (Final Milestone)
CSC3700 Advanced Web Application Development, Fall 2026, Prof. Lash

About
- This app shows the Aurora CS course list and tracks which courses a student has finished. It also shows which courses they can take next.
- Each student logs in with their own account and only sees their own progress.

How it works
- The login server checks usernames and passwords and gives the student a login pass (a token).
- The course server sends the course list and saves progress, but only for students with a valid pass.
- The website is what the student sees and clicks on.

Setup
- Switch to the milestone3 branch.
- Make a secret key and put the same key in both servers' settings files.
- Fill in the database login from the team sheet in each settings file.
- Run the migration file once to add a password column to the database.
- Run the seed file to create three test students. Their password is password123.


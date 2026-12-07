-- Final Milestone migration: run this ONCE on your team database.
-- It adds the password_hash column to the existing users table.
-- It does not drop or recreate any table.
ALTER TABLE users ADD COLUMN password_hash VARCHAR(60) NOT NULL AFTER username;

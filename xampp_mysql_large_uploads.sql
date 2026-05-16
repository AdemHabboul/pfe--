-- Run in phpMyAdmin: open database `onboarding_db` (or any), SQL tab, Execute.
-- Requires a user with SUPER / SYSTEM_VARIABLES_ADMIN (root on XAMPP usually works).

-- 1) See current limit (often 4M or 16M by default)
SHOW VARIABLES LIKE 'max_allowed_packet';

-- 2) Raise for ALL new connections until MySQL is restarted
--    134217728 = 128 MiB (good for document uploads up to ~100 MB with overhead)
SET GLOBAL max_allowed_packet = 134217728;

-- 3) Optional: this session only (phpMyAdmin’s current tab)
SET SESSION max_allowed_packet = 134217728;

-- 4) Confirm
SHOW VARIABLES LIKE 'max_allowed_packet';

-- PERSISTENT FIX (must edit file, not SQL alone):
-- Stop MySQL in XAMPP, edit: C:\xampp\mysql\bin\my.ini
-- Under [mysqld] add or change:
--   max_allowed_packet=128M
-- Save, start MySQL again, then run SHOW VARIABLES LIKE 'max_allowed_packet';

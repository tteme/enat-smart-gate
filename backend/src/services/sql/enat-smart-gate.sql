SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS access_logs;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS vehicles;
DROP TABLE IF EXISTS residents;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

-- users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  last_login TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ON UPDATE CURRENT_TIMESTAMP,
  CHECK(role IN ('admin','manager','security','cashier')),
  CHECK(status IN ('active','inactive','blocked'))
);


-- residents table
CREATE TABLE residents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE,
  house_number VARCHAR(20) NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ON UPDATE CURRENT_TIMESTAMP,
  CHECK(status IN ('active','inactive','blocked'))
);

------------------------------------------------------------

-- vehicles table
CREATE TABLE vehicles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resident_id INT NOT NULL,
  plate_number VARCHAR(20) UNIQUE NOT NULL,
  vehicle_model VARCHAR(50) NOT NULL,
  vehicle_color VARCHAR(30),
  vehicle_type VARCHAR(30),
  CHECK(vehicle_type IN ('car','motorcycle','truck','other'))
  rfid_tag VARCHAR(100) UNIQUE NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_vehicle_resident
  FOREIGN KEY (resident_id)
  REFERENCES residents(id)
  ON DELETE RESTRICT,
  CHECK(status IN ('active','inactive','blocked'))
);

------------------------------------------------------------

-- payments table
CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resident_id INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  transaction_id VARCHAR(50),
  payment_month DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  paid_at TIMESTAMP NULL,
  payment_method VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_payment_resident
  FOREIGN KEY (resident_id)
  REFERENCES residents(id)
  ON DELETE RESTRICT,
  CHECK (status IN ('paid','pending','overdue')),
  UNIQUE(resident_id, payment_month)
);

------------------------------------------------------------

-- access_logs table
CREATE TABLE access_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vehicle_id INT,
  access_type VARCHAR(20) NOT NULL,
  access_result VARCHAR(20) NOT NULL,
  reason TEXT,
  access_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  CONSTRAINT fk_access_vehicle
  FOREIGN KEY(vehicle_id)
  REFERENCES vehicles(id)
  ON DELETE SET NULL,
  CONSTRAINT fk_access_user
  FOREIGN KEY(created_by)
  REFERENCES users(id)
  ON DELETE SET NULL,
  CHECK(access_type IN ('entry','exit')),
  CHECK(access_result IN ('granted','denied'))

);

CREATE TABLE settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  monthly_fee DECIMAL(10,2) NOT NULL DEFAULT 1500,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ON UPDATE CURRENT_TIMESTAMP
);
INSERT INTO settings (monthly_fee)
VALUES (1500);

------------------------------------------------------------


-- Performance indexes

CREATE INDEX idx_access_time
ON access_logs(access_time);

CREATE INDEX idx_access_vehicle
ON access_logs(vehicle_id);

CREATE INDEX idx_access_result
ON access_logs(access_result);

CREATE INDEX idx_vehicle_resident
ON vehicles(resident_id);

CREATE INDEX idx_resident_house
ON residents(house_number);
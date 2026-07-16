-- ============================================================
-- Medicine Availability Finder — MySQL Schema + Sample Data
-- Run this file first: mysql -u root -p < schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS medicine_finder;
USE medicine_finder;

-- ---------------------------------------------------------------
-- USERS
-- ---------------------------------------------------------------
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  mobile_number VARCHAR(20),
  role ENUM('customer','admin','pharmacy') NOT NULL DEFAULT 'customer',
  pharmacy_id INT NULL, -- set when role = 'pharmacy', links to pharmacies.id
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------
-- PHARMACIES
-- ---------------------------------------------------------------
CREATE TABLE pharmacies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  address VARCHAR(255) NOT NULL,
  latitude DECIMAL(10,7),
  longitude DECIMAL(10,7),
  phone VARCHAR(20),
  opening_hours VARCHAR(100),
  is_24_7 BOOLEAN DEFAULT FALSE,
  delivery_available BOOLEAN DEFAULT TRUE,
  delivery_time_minutes INT DEFAULT 30,
  rating DECIMAL(2,1) DEFAULT 4.0,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------
-- MEDICINES
-- ---------------------------------------------------------------
CREATE TABLE medicines (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  generic_name VARCHAR(150),
  category VARCHAR(100),
  manufacturer VARCHAR(150),
  description TEXT,
  uses TEXT,
  dosage_info TEXT,
  side_effects TEXT,
  prescription_required BOOLEAN DEFAULT FALSE,
  base_price DECIMAL(10,2) NOT NULL,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------
-- INVENTORY  (per-pharmacy stock + price for a medicine)
-- ---------------------------------------------------------------
CREATE TABLE inventory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pharmacy_id INT NOT NULL,
  medicine_id INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock_status ENUM('in_stock','low_stock','out_of_stock') NOT NULL DEFAULT 'in_stock',
  quantity INT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (pharmacy_id) REFERENCES pharmacies(id) ON DELETE CASCADE,
  FOREIGN KEY (medicine_id) REFERENCES medicines(id) ON DELETE CASCADE,
  UNIQUE KEY uniq_pharmacy_medicine (pharmacy_id, medicine_id)
);

-- ---------------------------------------------------------------
-- DELIVERY ADDRESSES
-- ---------------------------------------------------------------
CREATE TABLE delivery_addresses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  label VARCHAR(50) DEFAULT 'Home',
  full_address VARCHAR(255) NOT NULL,
  city VARCHAR(100),
  pincode VARCHAR(12),
  is_default BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------
-- ORDERS
-- ---------------------------------------------------------------
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  pharmacy_id INT NOT NULL,
  delivery_address_id INT,
  status ENUM('order_placed','confirmed','packed','out_for_delivery','delivered','cancelled') NOT NULL DEFAULT 'order_placed',
  payment_method ENUM('upi','card','netbanking','cod') NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  delivery_charge DECIMAL(10,2) DEFAULT 30.00,
  discount DECIMAL(10,2) DEFAULT 0.00,
  total DECIMAL(10,2) NOT NULL,
  coupon_code VARCHAR(30),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (pharmacy_id) REFERENCES pharmacies(id),
  FOREIGN KEY (delivery_address_id) REFERENCES delivery_addresses(id)
);

-- ---------------------------------------------------------------
-- ORDER ITEMS
-- ---------------------------------------------------------------
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  medicine_id INT NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (medicine_id) REFERENCES medicines(id)
);

-- ---------------------------------------------------------------
-- WISHLIST
-- ---------------------------------------------------------------
CREATE TABLE wishlist (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  medicine_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (medicine_id) REFERENCES medicines(id) ON DELETE CASCADE,
  UNIQUE KEY uniq_user_medicine (user_id, medicine_id)
);

-- ---------------------------------------------------------------
-- REVIEWS
-- ---------------------------------------------------------------
CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  pharmacy_id INT NULL,
  medicine_id INT NULL,
  rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (pharmacy_id) REFERENCES pharmacies(id) ON DELETE CASCADE,
  FOREIGN KEY (medicine_id) REFERENCES medicines(id) ON DELETE CASCADE
);

-- ================================================================
-- SAMPLE DATA
-- ================================================================

INSERT INTO pharmacies (name, address, latitude, longitude, phone, opening_hours, is_24_7, delivery_available, delivery_time_minutes, rating, image_url) VALUES
('Apollo Pharmacy — Gandhipuram', '12 RS Puram Main Rd, Erode', 11.3410, 77.7172, '+91 98765 43210', '8:00 AM - 11:00 PM', FALSE, TRUE, 30, 4.6, '/images/pharmacy1.jpg'),
('MedPlus — Perundurai Road', '45 Perundurai Rd, Erode', 11.3500, 77.7300, '+91 98765 11223', '24 Hours', TRUE, TRUE, 25, 4.3, '/images/pharmacy2.jpg'),
('City Care Pharmacy', '3rd Cross, Sathy Road, Erode', 11.3600, 77.7400, '+91 98765 99887', '7:00 AM - 10:00 PM', FALSE, FALSE, 0, 4.1, '/images/pharmacy3.jpg'),
('Wellness Forever — Brough Road', 'Brough Rd, Erode', 11.3450, 77.7250, '+91 98765 55667', '24 Hours', TRUE, TRUE, 35, 4.7, '/images/pharmacy4.jpg');

INSERT INTO medicines (name, generic_name, category, manufacturer, description, uses, dosage_info, side_effects, prescription_required, base_price, image_url) VALUES
('Paracetamol 500mg', 'Paracetamol', 'Fever & Pain', 'GlaxoSmith Labs', 'Used to relieve mild to moderate pain and reduce fever.', 'Headache, fever, muscle aches, toothache, cold & flu symptoms.', '1 tablet every 4-6 hours. Do not exceed 8 tablets in 24 hours.', 'Nausea, rash (rare). Overdose can cause liver damage.', FALSE, 25.00, '/images/med1.jpg'),
('Dolo 650', 'Paracetamol 650mg', 'Fever & Pain', 'Micro Labs', 'A stronger dose of paracetamol for fever and body pain.', 'High fever, body ache, post-vaccination fever.', '1 tablet every 6 hours after food.', 'Mild stomach upset if taken empty stomach.', FALSE, 32.00, '/images/med2.jpg'),
('Crocin Advance', 'Paracetamol 500mg', 'Fever & Pain', 'GSK', 'Fast-acting fever and pain relief tablet.', 'Fever, headache, cold-related body pain.', '1-2 tablets every 4-6 hours, max 6/day.', 'Rare allergic reactions.', FALSE, 28.00, '/images/med3.jpg'),
('Azithromycin 500', 'Azithromycin', 'Antibiotic', 'Cipla', 'Broad-spectrum antibiotic for bacterial infections.', 'Respiratory, ear, and skin infections.', 'As prescribed — usually 1 tablet daily for 3 days.', 'Nausea, diarrhoea, abdominal pain.', TRUE, 118.00, '/images/med4.jpg'),
('Vitamin C 500mg', 'Ascorbic Acid', 'Supplement', 'HealthVit', 'Supports immunity and skin health.', 'Immune support, antioxidant, cold prevention.', '1 tablet daily after breakfast.', 'Mild stomach upset at high doses.', FALSE, 45.00, '/images/med5.jpg'),
('Cetirizine 10mg', 'Cetirizine HCl', 'Allergy', 'Sun Pharma', 'Antihistamine for allergy relief.', 'Sneezing, runny nose, itchy eyes, hives.', '1 tablet at night.', 'Drowsiness in some individuals.', FALSE, 18.00, '/images/med6.jpg'),
('ORS Sachet', 'Oral Rehydration Salts', 'Hydration', 'Electral', 'Replenishes lost fluids and electrolytes.', 'Dehydration, diarrhoea, heat exhaustion.', 'Dissolve 1 sachet in 200ml clean water.', 'None known when used as directed.', FALSE, 22.00, '/images/med7.jpg'),
('Amoxicillin 500', 'Amoxicillin', 'Antibiotic', 'Cipla', 'Penicillin-based antibiotic for infections.', 'Throat, ear, urinary and skin infections.', 'As prescribed — typically every 8 hours.', 'Diarrhoea, rash, nausea.', TRUE, 95.00, '/images/med8.jpg');

-- Inventory: stock/price per pharmacy per medicine
INSERT INTO inventory (pharmacy_id, medicine_id, price, stock_status, quantity) VALUES
(1,1,25.00,'in_stock',120),(1,2,33.00,'in_stock',80),(1,3,29.00,'low_stock',6),(1,4,120.00,'in_stock',40),(1,5,45.00,'out_of_stock',0),(1,6,18.00,'in_stock',60),(1,7,22.00,'in_stock',100),(1,8,98.00,'low_stock',5),
(2,1,24.00,'in_stock',90),(2,2,32.00,'low_stock',8),(2,3,27.00,'in_stock',70),(2,4,118.00,'out_of_stock',0),(2,5,44.00,'in_stock',50),(2,6,17.00,'in_stock',65),(2,7,21.00,'in_stock',85),(2,8,95.00,'in_stock',30),
(3,1,26.00,'low_stock',7),(3,2,34.00,'in_stock',40),(3,3,28.00,'out_of_stock',0),(3,4,122.00,'in_stock',25),(3,5,46.00,'in_stock',35),(3,6,18.00,'out_of_stock',0),(3,7,23.00,'low_stock',9),(3,8,97.00,'in_stock',20),
(4,1,25.00,'in_stock',150),(4,2,32.00,'in_stock',95),(4,3,28.00,'in_stock',60),(4,4,115.00,'in_stock',55),(4,5,43.00,'low_stock',4),(4,6,18.00,'in_stock',70),(4,7,22.00,'in_stock',110),(4,8,96.00,'low_stock',6);

-- Demo users (password for all = "password123", pre-hashed with bcrypt, 10 rounds)
-- Hash below corresponds to "password123" — replace via the register endpoint in production.
INSERT INTO users (name, email, password_hash, mobile_number, role, pharmacy_id) VALUES
('Admin User', 'admin@medfinder.com', '$2b$10$CwTycUXWue0Thq9StjUM0uJ8gK6iQnyZfkV/fq1FOc9dP0Rewwlpe', '9999900000', 'admin', NULL),
('Apollo Pharmacy Owner', 'apollo@medfinder.com', '$2b$10$CwTycUXWue0Thq9StjUM0uJ8gK6iQnyZfkV/fq1FOc9dP0Rewwlpe', '9999900001', 'pharmacy', 1),
('Priya Sharma', 'priya@example.com', '$2b$10$CwTycUXWue0Thq9StjUM0uJ8gK6iQnyZfkV/fq1FOc9dP0Rewwlpe', '9999900002', 'customer', NULL);

INSERT INTO delivery_addresses (user_id, label, full_address, city, pincode, is_default) VALUES
(3, 'Home', '12 RS Puram Main Rd, Erode', 'Erode', '638001', TRUE);

INSERT INTO reviews (user_id, pharmacy_id, rating, comment) VALUES
(3, 1, 5, 'Found my mother medicine at a shop 5 minutes away. Stock info was accurate.'),
(3, 2, 5, 'Delivery arrived faster than the app estimated.'),
(3, 3, 4, 'Good app overall, wish more small pharmacies were listed.');

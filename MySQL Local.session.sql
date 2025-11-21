CREATE TABLE contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  message VARCHAR(255)
);


CREATE TABLE feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ratings INT NOT NULL,
  message TEXT NOT NULL
);
INSERT INTO feedback (ratings,message) VALUES (1, 'hello world i am nitya');
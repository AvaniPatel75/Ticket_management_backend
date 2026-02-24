CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    NAME ENUM('MANAGER','USER','SUPPORT') UNIQUE NOT NULL
)


CREATE TABLE  IF NOT EXISTS users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password varchar(255) NOT NULL,
    role_id INT  NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
   	CONSTRAINT role_id FOREIGN KEY (role_id) REFERENCES roles(id)
)

CREATE TABLE tickets(
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('OPEN','IN_PROGRESS','RESOLVED','CLOSED') DEFAULT 'OPEN',
    priority ENUM('LOW','MEDIUM','HIGH') DEFAULT 'MEDIUM',
    created_by INT NOT NULL,
    assigned_to INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT created_by FOREIGN KEY (created_by) REFERENCES users(id),
    CONSTRAINT assigned_to FOREIGN KEY (assigned_to) REFERENCES users(id)
)
CREATE TABLE ticket_comment(
    id	INT	AUTO_INCREMENT PRIMARY KEY, 
    ticket_id	INT,
    CONSTRAINT ticket_id FOREIGN KEY (ticket_id) REFERENCES tickets(id),
    user_id	INT,
    CONSTRAINT user_id FOREIGN KEY (user_id) REFERENCES users(id),
    comment	TEXT NOT NULL
    created_at	TIMESTAMP ,DEFAULT CURRENT_TIMESTAMP
)
CREATE TABLE ticket_status_los(
    id INT AUTO_INCREMENT PRIMARY KEY,
    ticket_id INT  NOT NULL,
    old_status ENUM('OPEN','IN_PROGRESS','RESOLVED','CLOSED') NOT NULL,
    new_status ENUM('OPEN','IN_PROGRESS','RESOLVED','CLOSED') NOT NULL,
    changed_by INT,
    chnaged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT changed_by FOREIGN KEY (changed_by) REFERENCES users(id),
    CONSTRAINT ticket_id FOREIGN KEY (ticket_id) REFERENCES tickets(id)
)
CREATE TABLE ticket_status_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ticket_id INT NOT NULL,
  old_status ENUM('OPEN','IN_PROGRESS','RESOLVED','CLOSED') NOT NULL,
  new_status ENUM('OPEN','IN_PROGRESS','RESOLVED','CLOSED') NOT NULL,
  changed_by INT,
  changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_statuslog_ticket FOREIGN KEY (ticket_id) REFERENCES tickets(id) ON DELETE CASCADE,
  CONSTRAINT fk_statuslog_user FOREIGN KEY (changed_by) REFERENCES users(id)
);

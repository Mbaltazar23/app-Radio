USE radio_admin;

INSERT INTO users (name, username, email, password, role, is_active)
VALUES (
  'Administrador',
  'admin',
  'admin@radioapp.local',
  '$2b$10$35tZXngDTGR7oWe4X0jnyeKkmKw4IBTVx3NjPrvt1hGW8NMzTP1CK',
  'admin',
  1
)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  email = VALUES(email),
  role = VALUES(role),
  is_active = VALUES(is_active);
-- Crear las bases de datos
CREATE DATABASE IF NOT EXISTS Production;
CREATE DATABASE IF NOT EXISTS Testing;

-- Crear usuario ladmin
CREATE USER IF NOT EXISTS 'ladmin'@'%' IDENTIFIED BY 'qegawoñjrnglñ124#GUIQF#!!#T';
GRANT ALL PRIVILEGES ON *.* TO 'ladmin'@'%' WITH GRANT OPTION;

FLUSH PRIVILEGES;

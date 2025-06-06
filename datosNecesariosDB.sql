INSERT INTO Production.auth (
    id, email, username, password, role, is_active, google_id, oauth_provider
) VALUES
(1, 'admin@example.com', NULL, '$argon2id$v=19$m=65536,t=2,p=1$rXuaA41pQB1kgMURbW1sljM/S7deTCL//GYcSggFxf8$17BVaal02P/pm4X7jtZIayZuGaXC5IGAEAAHM4i294U', 'ADMIN', 1, NULL, NULL),
(2, 'evento@example.com', NULL, '$argon2id$v=19$m=65536,t=2,p=1$VruadlaBvICXZjGbrzDvT5Rhm/tDQiet9ZEkcKL7R2w$RbqhrW7BXHalQcGSAAcMdFMrqua0kOaer4y6BdQxHKc', 'EVENTS', 1, NULL, NULL),
(3, 'pam@gmail.com', 'Pam', '$argon2id$v=19$m=65536,t=2,p=1$JLUVCpXH5TQ9hCPUX7zxwqjBuVsWyhmANBQOfpIaoSE$M3cvCIICMZktoOIAzvPfg//rn9oVb+HrY3IMIZrsUpg', 'MEMBERSHIP', 1, NULL, NULL),
(4, 'deportes@example.com', 'deportes', '$argon2id$v=19$m=65536,t=2,p=1$QF5ixnPd7k0TmgoJX19FkI+xuYlNQuKiaM20YF71OxE$UROjwDuibaiEuOhBSI8jVMuikxJ4sXs7dGUK1do3W/M', 'SPORTS', 1, NULL, NULL);

-- Donnees initiales (a executer dans phpMyAdmin > base smartstage > onglet SQL,
-- ou a saisir une par une via l'onglet "Inserer").
-- A lancer APRES la creation de la table par Prisma.

INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
('Stage developpeur React', 'WebMaroc', 'Rabat', 'Developpement Web', '2 mois', 'Participation au developpement d''interfaces React pour une plateforme de e-commerce.'),
('Stage Intelligence Artificielle', 'DataVision', 'Casablanca', 'Intelligence Artificielle', '3 mois', 'Entrainement et evaluation de modeles de classification d''images avec Python.'),
('Stage Data Analyst', 'AnalytiX', 'Rabat', 'Data', '2 mois', 'Nettoyage de donnees, creation de tableaux de bord et analyse des indicateurs de vente.'),
('Stage Developpeur Backend NestJS', 'CloudTech', 'Marrakech', 'Developpement Web', '3 mois', 'Conception d''API REST avec NestJS, Prisma et MySQL.'),
('Stage Administration Reseaux', 'NetSecure', 'Beni Mellal', 'Reseaux', '1 mois', 'Supervision du reseau local et mise en place de regles de securite.'),
('Stage Developpement Mobile', 'AppFactory', 'Fes', 'Mobile', '2 mois', 'Developpement d''une application mobile de suivi de livraisons.');

-- Requetes de consultation demandees (etape 7.1) :
-- SELECT * FROM stages;
-- SELECT * FROM stages WHERE id = 1;
-- SELECT * FROM stages WHERE ville = 'Rabat';

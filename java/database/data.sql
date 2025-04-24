BEGIN TRANSACTION;

-- the password for both users is "password"
INSERT INTO users (user_id, username, password_hash, role) VALUES (1, 'user', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');
INSERT INTO users (user_id, username, password_hash, role) VALUES (2, 'admin', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_ADMIN');
INSERT INTO users (user_id, username, password_hash, role) VALUES (3, 'Usertest', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');


INSERT INTO sale (address) VALUES ('The stars');
INSERT INTO sale (address) VALUES ('The moon');

INSERT INTO item (type) VALUES ('S');
INSERT INTO item (type) VALUES ('M');
INSERT INTO item (type) VALUES ('L');

INSERT INTO item (type, name, price, specialty) VALUES ('L','Deluxe', 15.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('M','Deluxe', 12.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('S','Deluxe', 10.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('L', 'Pepperoni', 15.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('M', 'Pepperoni', 12.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('S', 'Pepperoni', 10.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('L', 'Cheese', 15.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('M', 'Cheese', 12.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('S', 'Cheese', 10.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('L', 'Margarita ', 15.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('M', 'Margarita ', 12.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('S', 'Margarita ', 10.50, true);

INSERT INTO item (type, name, price) VALUES ('Wings', 'Buffalo Wings', 10.50);
INSERT INTO item (type, name, price) VALUES ('Other', 'Breadsticks', 5.50);
INSERT INTO item (type, name, price) VALUES ('Drink', 'Water', 2.00) ;

INSERT INTO ingredient (name, price, quantity) VALUES ('Pepperoni', 5.00, 15);
INSERT INTO ingredient (name, price, quantity) VALUES ('Bacon', 2.00, 12);
INSERT INTO ingredient (name, price, quantity) VALUES ('Beef', 3.00, 5);
INSERT INTO ingredient (name, price) VALUES ('Mushrooms', 2.00);
INSERT INTO ingredient (name, price, quantity) VALUES ('Wings', 3.00, 10);
INSERT INTO ingredient (name, price, quantity) VALUES ('L Pizza Base', 10, 15);

INSERT INTO item_ingredient (item_id, ingredient_id) VALUES(1, 1);
INSERT INTO item_ingredient (item_id, ingredient_id) VALUES(2, 2);
INSERT INTO item_ingredient (item_id, ingredient_id) VALUES(3, 3);
INSERT INTO item_ingredient (item_id, ingredient_id) VALUES(4, 4);
INSERT INTO item_ingredient (item_id, ingredient_id) VALUES (5, 5);
INSERT INTO item_ingredient (item_id, ingredient_id) VALUES (3, 6);

INSERT INTO item_sale (item_id, sale_id) VALUES (1, 1);
INSERT INTO item_sale (item_id, sale_id) VALUES (2, 1);
INSERT INTO item_sale (item_id, sale_id) VALUES (3, 2);
INSERT INTO item_sale (item_id, sale_id) VALUES (4, 2);

INSERT INTO item_sale (item_id, sale_id) VALUES (5, 1);
INSERT INTO item_sale (item_id, sale_id) VALUES (6, 2);
INSERT INTO item_sale (item_id, sale_id) VALUES (7, 1);
INSERT INTO item_sale (item_id, sale_id) VALUES (7, 2);

COMMIT TRANSACTION;

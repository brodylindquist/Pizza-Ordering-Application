BEGIN TRANSACTION;

-- the password for both users is "password"
INSERT INTO users (user_id, username, password_hash, role) VALUES (1, 'user', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');
INSERT INTO users (user_id, username, password_hash, role) VALUES (2, 'admin', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_ADMIN');
INSERT INTO users (user_id, username, password_hash, role) VALUES (3, 'Usertest', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');


INSERT INTO sale (cust_name, address) VALUES ('Person 1','The stars');
INSERT INTO sale (cust_name, address, payment_info) VALUES ('Person 3','The moon', '1099109910991099');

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

INSERT INTO item (type, name, price, specialty) VALUES ('Wings', 'Buffalo Wings', 10.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('Other', 'Breadsticks', 5.50, true);
INSERT INTO item (type, name, price, specialty) VALUES ('Drink', 'Water', 2.00, true) ;

INSERT INTO ingredient (name, price, quantity, type) VALUES ('Pepperoni', 5.00, 15, 'regular');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Bacon', 2.00, 12, 'regular');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Literal Gold', 50.00, 2, 'premium');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Ambrosia', 200.00, 1, 'premium');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Alfredo', 3.00, 5, 'sauce');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Italian', 2.00, 0, 'sauce');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Gluten Free', 3.00, 10, 'Crust');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Normal', 10, 15, 'Crust');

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

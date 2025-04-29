BEGIN TRANSACTION;

-- the password for both users is "password"
INSERT INTO users (user_id, username, password_hash, role) VALUES (1, 'user', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');
INSERT INTO users (user_id, username, password_hash, role) VALUES (2, 'admin', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_ADMIN');
INSERT INTO users (user_id, username, password_hash, role) VALUES (3, 'Usertest', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');


INSERT INTO sale (cust_name, address, status) VALUES ('Person 1','The stars', 'PENDING');
INSERT INTO sale (cust_name, address, payment_info, status) VALUES ('Person 3','The moon', '1099109910991099', 'COMPLETE');

INSERT INTO item (type, name, price, specialty) VALUES ('L','Deluxe', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('M','Deluxe', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('S','Deluxe', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('L', 'Pepperoni', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('M', 'Pepperoni', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('S', 'Pepperoni', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('L', 'Cheese', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('M', 'Cheese', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('S', 'Cheese', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('L', 'Margarita ', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('M', 'Margarita ', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('S', 'Margarita ', 10.00, true);

INSERT INTO item (type, name, price, specialty) VALUES ('Wings', 'Buffalo Wings', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('Other', 'Breadsticks', 10.00, true);
INSERT INTO item (type, name, price, specialty) VALUES ('Drink', 'Water', 10.00, true) ;

INSERT INTO ingredient (name, price, quantity, type) VALUES ('Pepperoni', 0.10, 15, 'regular');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Bacon', 0.10, 12, 'regular');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Literal Gold', 0.10, 2, 'premium');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Ambrosia', 0.10, 1, 'premium');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Pineapple', 0.10, 1, 'premium');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Developers Tears', 0.10, 1, 'premium');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Java (beans)', 0.10, 1, 'premium');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Truffles', 0.10, 1, 'premium');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Bananas', 0.10, 1, 'premium');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Alfredo', 0.10, 5, 'sauce');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Saucey', 0.10, 5, 'sauce');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Saucyer', 0.10, 5, 'sauce');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Sauciest', 0.10, 5, 'sauce');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Italian', 0.10, 0, 'sauce');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Gluten Free', 0.10, 10, 'Crust');
INSERT INTO ingredient (name, price, quantity, type) VALUES ('Normal', 0.10, 15, 'Crust');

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

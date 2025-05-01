BEGIN TRANSACTION;

-- the password for both users is "password"
INSERT INTO users (user_id, username, password_hash, role) VALUES (1, 'user', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');
INSERT INTO users (user_id, username, password_hash, role) VALUES (2, 'admin', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_ADMIN');
INSERT INTO users (user_id, username, password_hash, role) VALUES (3, 'Usertest', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');


INSERT INTO sale (cust_name, address, status) VALUES ('Person 1','The stars', 'Pending');
INSERT INTO sale (cust_name, address, payment_info, status) VALUES ('Person 3','The moon', '1099109910991099', 'Complete');
INSERT INTO sale (cust_name, address, payment_info, status) VALUES ('Person 3','The moon', '1099109910991099', 'Ready');
INSERT INTO sale (cust_name, address, payment_info, status) VALUES ('Person 3','The moon', '1099109910991099', 'Canceled');

INSERT INTO item (type, name, price, specialty, status, img) VALUES ('L','Deluxe', 10.00, true, 'active', 'delicious-meat-lovers-pizza-with-pepperoni-sausage-green-peppers-cheesy-goodness-perfect-party-family-meal-tasty-treat_632498-28316.avif');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('M','Deluxe', 10.00, true, 'active', 'delicious-meat-lovers-pizza-with-pepperoni-sausage-green-peppers-cheesy-goodness-perfect-party-family-meal-tasty-treat_632498-28316.avif');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('S','Deluxe', 10.00, true, 'active', 'delicious-meat-lovers-pizza-with-pepperoni-sausage-green-peppers-cheesy-goodness-perfect-party-family-meal-tasty-treat_632498-28316.avif');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('L', 'Pepperoni', 10.00, true, 'active', 'pep-pizza.png');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('M', 'Pepperoni', 10.00, true, 'active', 'pep-pizza.png');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('S', 'Pepperoni', 10.00, true, 'active', 'pep-pizza.png');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('L', 'Cheese', 10.00, true, 'active', '0fe320a745b0e59ccc5247efdf5203.webp');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('M', 'Cheese', 10.00, true, 'active', '0fe320a745b0e59ccc5247efdf5203.webp');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('S', 'Cheese', 10.00, true, 'active', '0fe320a745b0e59ccc5247efdf5203.webp');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('L', 'Margarita ', 10.00, true, 'active', 'delicious-cheese-pizza-isolated-transparent-background_84443-1205.avif');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('M', 'Margarita ', 10.00, true, 'active', 'delicious-cheese-pizza-isolated-transparent-background_84443-1205.avif');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('S', 'Margarita ', 10.00, true, 'active', 'delicious-cheese-pizza-isolated-transparent-background_84443-1205.avif');

INSERT INTO item (type, name, price, specialty, status, img) VALUES ('Wings', 'Buffalo Wings', 10.00, false, 'active', 'plate-chicken-wings-with-sauce-transparent-background_927015-231.avif');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('Other', 'Breadsticks', 10.00, false, 'active', 'italian-bread-11526057010agtqurf00k.png');
INSERT INTO item (type, name, price, specialty, status, img) VALUES ('Drink', 'Cola', 10.00, false, 'inactive', 'refreshing-iced-cola-drink-glass_84443-40553.avif');

INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Pepperoni', 0.10, 15, 'regular', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Bacon', 0.10, 12, 'regular', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Literal Gold', 0.10, 2, 'premium', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Ambrosia', 0.10, 1, 'premium', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Pineapple', 0.10, 1, 'premium', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Developers Tears', 0.10, 1, 'premium', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Java (beans)', 0.10, 1, 'premium', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Truffles', 0.10, 1, 'premium', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Bananas', 0.10, 1, 'premium', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Ham', 0.10, 1, 'premium', 'inactive');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Olives', 0.10, 1, 'premium', 'inactive');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Alfredo', 0.10, 5, 'sauce', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Saucey', 0.10, 5, 'sauce', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Saucyer', 0.10, 5, 'sauce', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Sauciest', 0.10, 5, 'sauce', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Italian', 0.10, 0, 'sauce', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Gluten Free', 0.10, 10, 'Crust', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Small', 0.10, 15, 'S', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Medium', 0.10, 15, 'M', 'active');
INSERT INTO ingredient (name, price, quantity, type, status) VALUES ('Large', 0.10, 15, 'L', 'active');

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

BEGIN TRANSACTION;

-- the password for both users is "password"
INSERT INTO users (user_id, username, password_hash, role) VALUES (1, 'user', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');
INSERT INTO users (user_id, username, password_hash, role) VALUES (2, 'admin', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_ADMIN');
INSERT INTO users (user_id, username, password_hash, role) VALUES (3, 'Usertest', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_USER');


INSERT INTO sale (sale_id, customer, price, is_delivery) VALUES (1, 'Tom', 39.00, FALSE);
INSERT INTO sale (sale_id, customer, price, is_delivery) VALUES (2, 'Alex', 20.00, TRUE);

INSERT INTO pizza_size(size_id, size_disc, size_price) VALUES(1,'Large', 20.00);
INSERT INTO pizza_size(size_id, size_disc, size_price) VALUES(2,'Medium', 15.00);
INSERT INTO pizza_size(size_id, size_disc, size_price) VALUES(3,'Small', 10.00);

INSERT INTO pizza (pizza_id, sale_id, size_id, pizza_price, creator) VALUES (1, 1, 1, 20.00, 'John Doe');
INSERT INTO pizza (pizza_id, sale_id, size_id, pizza_price, creator) VALUES (2, 1, 2, 15.00, 'Jane Doe');
INSERT INTO pizza (pizza_id, sale_id, size_id, pizza_price, creator) VALUES (3, 2, 3, 20, 'Person 3');
INSERT INTO pizza (pizza_id, pizza_price, pizza_name) VALUES (4, 20.00, 'Deluxe');


INSERT INTO topping(topping_id, name, topping_price) VALUES (1, 'Pepperoni', 5.00);
INSERT INTO topping(topping_id, name, topping_price) VALUES (2, 'Bacon', 2.00);
INSERT INTO topping(topping_id, name, topping_price) VALUES (3, 'Beef', 3.00);
INSERT INTO topping(topping_id, name, topping_price) VALUES (4, 'Mushrooms', 2.00);

INSERT INTO pizza_topping(pizza_id, topping_id) VALUES(1, 1);
INSERT INTO pizza_topping(pizza_id, topping_id) VALUES(2, 2);
INSERT INTO pizza_topping(pizza_id, topping_id) VALUES(4, 3);
INSERT INTO pizza_topping(pizza_id, topping_id) VALUES(4, 3);

COMMIT TRANSACTION;

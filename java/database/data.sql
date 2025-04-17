BEGIN TRANSACTION;

-- the password for both users is "password"
INSERT INTO users (username,password_hash,role) VALUES ('user','$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC','ROLE_USER');
INSERT INTO users (username,password_hash,role) VALUES ('admin','$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC','ROLE_ADMIN');


INSERT INTO sale (customer, price, is_delivery) VALUES ('Tom', 39.00, FALSE);
INSERT INTO sale (customer, price, is_delivery) VALUES ('Alex', 20.00, TRUE);

INSERT INTO pizza_size(size_id, size_disc, size_price) VALUES('L','Large', 20.00);
INSERT INTO pizza_size(size_id, size_disc, size_price) VALUES('M','Medium', 15.00);
INSERT INTO pizza_size(size_id, size_disc, size_price) VALUES('S','Small', 10.00);

INSERT INTO pizza (sale_id, size_id, pizza_price, creator) VALUES (1,'L', 20.00, 'John Doe');
INSERT INTO pizza (sale_id, size_id, pizza_price, creator) VALUES (1,'M', 15.00, 'Jane Doe');
INSERT INTO pizza (sale_id, size_id, pizza_price, creator) VALUES (2,'L', 20, 'Person 3');

INSERT INTO pizza (pizza_price, pizza_name) VALUES (20.00, 'Deluxe');

INSERT INTO topping(name, topping_price) VALUES ('Pepperoni', 5.00);
INSERT INTO topping(name, topping_price) VALUES ('Bacon', 2.00);

INSERT INTO topping(name, topping_price) VALUES ('Beef', 3.00);
INSERT INTO topping(name, topping_price) VALUES ('Mushrooms', 2.00);

INSERT INTO pizza_topping(pizza_id, topping_id) VALUES(1,1);
INSERT INTO pizza_topping(pizza_id, topping_id) VALUES(2,2);
INSERT INTO pizza_topping(pizza_id, topping_id) VALUES(4,3);
INSERT INTO pizza_topping(pizza_id, topping_id) VALUES(4,3);


COMMIT TRANSACTION;

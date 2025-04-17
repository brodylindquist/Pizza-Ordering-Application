BEGIN TRANSACTION;



INSERT INTO sale (customer, price, is_delivery) VALUES ('Tom', 39.00, FALSE);
INSERT INTO sale (customer, price, is_delivery) VALUES ('Alex', 20.00, TRUE);

INSERT INTO pizza_size(size_id, size_disc, size_price) VALUES('L','Large', 20.00);
INSERT INTO pizza_size(size_id, size_disc, size_price) VALUES('M','Medium', 15.00);
INSERT INTO pizza_size(size_id, size_disc, size_price) VALUES('S','Small', 10.00);

INSERT INTO pizza (sale_id, size_id, pizza_price) VALUES (1,'L', 20.00);
INSERT INTO pizza (sale_id, size_id, pizza_price) VALUES (1,'M', 15.00);
INSERT INTO pizza (sale_id, size_id, pizza_price) VALUES (2,'L', 20);

INSERT INTO pizza (pizza_price, pizza_name) VALUES (20.00, 'Deluxe');

INSERT INTO topping(name, topping_price) VALUES ('Pineapple', 5.00);
INSERT INTO topping(name, topping_price) VALUES ('Bacon', 2.00);

INSERT INTO topping(name, topping_price) VALUES ('Beef', 3.00);
INSERT INTO topping(name, topping_price) VALUES ('Mushrooms', 2.00);

INSERT INTO pizza_topping(pizza_id, topping_name) VALUES(1,'Pineapple');
INSERT INTO pizza_topping(pizza_id, topping_name) VALUES(2,'Bacon');
INSERT INTO pizza_topping(pizza_id, topping_name) VALUES(4,'Pineapple');
INSERT INTO pizza_topping(pizza_id, topping_name) VALUES(4,'Bacon');

COMMIT TRANSACTION;

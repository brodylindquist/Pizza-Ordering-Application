BEGIN TRANSACTION;



CREATE TABLE users (
	user_id SERIAL,
	username varchar(50) NOT NULL UNIQUE,
	password_hash varchar(200) NOT NULL,
	role varchar(50) NOT NULL,
	CONSTRAINT PK_user PRIMARY KEY (user_id)
);


CREATE TABLE sale(
	sale_id SERIAL,
	customer varchar(50) NOT NULL UNIQUE,
	price INTEGER NOT NULL,
	is_delivery BOOLEAN NOT NULL ,
	CONSTRAINT PK_sale PRIMARY KEY (sale_id)
);

CREATE TABLE pizza(
    sale_id SERIAL,
	pizza_id SERIAL,
	pizza_name VARCHAR(20),
	size_id CHARACTER VARYING(2),
	pizza_price INTEGER NOT NULL,
	creator VARCHAR(50),
	CONSTRAINT PK_pizza PRIMARY KEY (pizza_id)
);

CREATE TABLE topping(
	topping_id SERIAL,
	name varchar(20) NOT NULL UNIQUE,
	topping_price INTEGER NOT NULL,
	CONSTRAINT PK_topping PRIMARY KEY (topping_id),
	CONSTRAINT UQ_name UNIQUE(name)
);

CREATE TABLE pizza_topping(
	pizza_id INTEGER,
	topping_id INTEGER

);

CREATE Table pizza_size(
    size_id CHARACTER VARYING(2),
    size_disc varchar(10),
    size_price INTEGER NOT NULL,
    CONSTRAINT PK_pizza_size PRIMARY KEY (size_id)

);

ALTER TABLE pizza ADD CONSTRAINT FK_pizza_sale FOREIGN KEY(sale_id) REFERENCES sale(sale_id);
ALTER TABLE pizza_topping ADD CONSTRAINT FK_pizza_topping_topping FOREIGN KEY(topping_id) REFERENCES topping(topping_id);
ALTER TABLE pizza_topping ADD CONSTRAINT FK_pizza_topping_pizza FOREIGN KEY(pizza_id) REFERENCES pizza(pizza_id);
ALTER TABLE pizza ADD CONSTRAINT FK_pizza_size FOREIGN KEY(size_id) REFERENCES pizza_size(size_id);


COMMIT TRANSACTION;

BEGIN TRANSACTION;



CREATE TABLE users (
	user_id SERIAL,
	username varchar(50) NOT NULL UNIQUE,
	password_hash varchar(200) NOT NULL,
	role varchar(50) NOT NULL,
	CONSTRAINT PK_user PRIMARY KEY (user_id)
);


CREATE TABLE sale(
	id SERIAL,
	cust_id INTEGER,
	customer VARCHAR(50) NOT NULL UNIQUE,
	is_delivery BOOLEAN DEFAULT FALSE,
	address VARCHAR(75),
	item VARCHAR(50),
	price INTEGER,
	status VARCHAR(10) DEFAULT 'PENDING',
	CONSTRAINT PK_sale PRIMARY KEY (id)
);



CREATE TABLE item(
    id SERIAL,
	name VARCHAR(20),
	type CHARACTER VARYING(25),
	price INTEGER,
	img varchar(100),
	CONSTRAINT PK_item PRIMARY KEY (id)
);


CREATE TABLE item_sale(
    id SERIAL,
	item_id INTEGER,
	sale_id INTEGER,
	CONSTRAINT PK_item_sale PRIMARY KEY (id),
	CONSTRAINT FK_item_sale_sale FOREIGN KEY (sale_id) REFERENCES sale(id),
	CONSTRAINT FK_item_sale_item FOREIGN KEY (item_id) REFERENCES item(id)
);


CREATE TABLE ingredient(
	id SERIAL,
	name varchar(25) NOT NULL UNIQUE,
	price FLOAT NOT NULL,
	quantity INTEGER NOT NULL DEFAULT 0,
	CONSTRAINT PK_ingredient PRIMARY KEY (id)
);

CREATE TABLE item_ingredient(
    id SERIAL,
	item_id INTEGER,
	ingredient_id INTEGER,
	CONSTRAINT PK_item_ingredient PRIMARY KEY (id),
	CONSTRAINT FK_item_ingredient_ingredient FOREIGN KEY (ingredient_id) REFERENCES ingredient(id),
	CONSTRAINT FK_item_ingredient_item FOREIGN KEY (item_id) REFERENCES item(id)
);



COMMIT TRANSACTION;

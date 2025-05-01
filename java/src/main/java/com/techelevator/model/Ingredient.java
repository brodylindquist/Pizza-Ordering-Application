package com.techelevator.model;

import java.math.BigDecimal;

public class Ingredient {

    int id;
    String name;
    BigDecimal price;
    int quantity;
    private String type;

    public Ingredient(int topping_id, String name, String type, BigDecimal topping_price, int quantity){
        this.id = topping_id;
        this.name = name;
        this.type = type;
        this.price = topping_price;
        this.quantity = quantity;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public int getQuantity() {
        return quantity;
    }

    public String getType() {
        return type;
    }
}

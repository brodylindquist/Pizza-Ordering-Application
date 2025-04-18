package com.techelevator.model;

public class Ingredient {

    int id;
    String name;
    int topping_price;
    int quantity;

    public Ingredient(int topping_id, String name, int topping_price, int quantity){
        this.id = topping_id;
        this.name = name;
        this.topping_price = topping_price;
        this.quantity = quantity;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public int getTopping_price() {
        return topping_price;
    }

    public int getQuantity() {
        return quantity;
    }
}

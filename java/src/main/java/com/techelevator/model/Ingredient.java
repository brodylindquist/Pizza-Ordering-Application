package com.techelevator.model;

public class Ingredient {

    int id;
    String name;
    double price;
    int quantity;

    public Ingredient(int topping_id, String name, double topping_price, int quantity){
        this.id = topping_id;
        this.name = name;
        this.price = topping_price;
        this.quantity = quantity;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getPrice() {
        return price;
    }

    public int getQuantity() {
        return quantity;
    }
}

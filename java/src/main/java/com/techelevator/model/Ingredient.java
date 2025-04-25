package com.techelevator.model;

public class Ingredient {

    int id;
    String name;
    double price;
    int quantity;
    private String type;

    public Ingredient(int topping_id, String name, String type, double topping_price, int quantity){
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

    public double getPrice() {
        return price;
    }

    public int getQuantity() {
        return quantity;
    }

    public String getType() {
        return type;
    }
}

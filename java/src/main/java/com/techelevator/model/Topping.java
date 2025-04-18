package com.techelevator.model;

public class Topping {

    int topping_id;
    String name;
    int topping_price;

    public Topping(int topping_id, String name, int topping_price){
        this.topping_id = topping_id;
        this.name = name;
        this.topping_price = topping_price;
    }
    public Topping(){

    }

    public int getTopping_id() {
        return topping_id;
    }

    public String getName() {
        return name;
    }

    public int getTopping_price() {
        return topping_price;
    }
}

package com.techelevator.model;

public class Item {
   private int id;
   private String type;
   private Double price;
   private String name;

    public Item(int itemId, String type, String name) {
        this.id = itemId;
        this.type = type;
        this.name = name;
    }

    public Item(){

    }

    public int getId() {
        return id;
    }

    public String getType() {
        return type;
    }

    public String getName() {
        return name;
    }

}

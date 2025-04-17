package com.techelevator.model;

public class Pizza {
   private int saleId;
   private int pizzaId;
   private int sizeId;
   private Double price;
   private String name;

    public Pizza(int saleId, int pizzaId, int sizeId, Double price, String name) {
        this.saleId = saleId;
        this.pizzaId = pizzaId;
        this.sizeId = sizeId;
        this.price = price;
        this.name = name;
    }

    public Pizza(){

    }

    public int getSaleId() {
        return saleId;
    }

    public int getPizzaId() {
        return pizzaId;
    }

    public int getSizeId() {
        return sizeId;
    }

    public Double getPrice() {
        return price;
    }

    public String getName() {
        return name;
    }

    public void setSaleId(int saleId) {
        this.saleId = saleId;
    }

    public void setPizzaId(int pizzaId) {
        this.pizzaId = pizzaId;
    }

    public void setSizeId(int sizeId) {
        this.sizeId = sizeId;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public void setName(String name) {
        this.name = name;
    }
}

package com.techelevator.model;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class Item {
   private int id;
   private String type;
   private String name;
   private BigDecimal price;
   private List<Integer> ingredients = new ArrayList<>();
   public String img;
   private boolean active;

    public Item(int itemId, String type, String name, BigDecimal price, String img, boolean active, List<Integer> ingredients) {
        this(itemId, type, name, price, img, active);
        this.ingredients = ingredients;
    }

    public Item(int itemId, String type, String name, BigDecimal price, String img, boolean active) {
        this.id = itemId;
        this.type = type;
        this.name = name;
        this.price = price;
        this.img = img;
        this.active = active;
    }
    public Item(Item item){
        this.id = item.getId();
        this.type = item.getType();
        this.name = item.getName();
        this.price = item.getItemPrice();
        this.img = item.getImg();
        this.active = item.isActive();
        this.ingredients = item.getIngredients();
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

    public BigDecimal getItemPrice() {
        return price == null ? BigDecimal.valueOf(0.00) : price;
    }

    public String getImg() {
        return img;
    }

    public void setId(int id) {
        this.id = id;
    }

    public List<Integer> getIngredients() {
        return ingredients;
    }

    public boolean isActive() {
        return active;
    }

    public void setIngredients(List<Integer> ingredients) {
        this.ingredients = ingredients;
    }

    public void setImg(String img) {
        this.img = img;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public void addIngredient(int ingredient){
        this.ingredients.add(ingredient);
    }


}

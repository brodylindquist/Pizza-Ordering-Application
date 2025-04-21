package com.techelevator.model;

import java.util.List;

public class Item {
   private int id;
   private String type;
   private String name;
   private List<Integer> ingredients;
   String img;

    public Item(int itemId, String type, String name, List<Integer> ingredients) {
        this(itemId, type, name);
        this.ingredients = ingredients;
    }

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

    public String getImg() {
        return img;
    }

    public void setId(int id) {
        this.id = id;
    }

    public List<Integer> getIngredients() {
        return ingredients;
    }

    public void setIngredients(List<Integer> ingredients) {
        this.ingredients = ingredients;
    }

    public void setImg(String img) {
        this.img = img;
    }
}

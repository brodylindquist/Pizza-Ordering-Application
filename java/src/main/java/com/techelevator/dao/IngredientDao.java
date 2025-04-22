package com.techelevator.dao;

import com.techelevator.model.Ingredient;
import com.techelevator.model.Item;

import java.util.List;

public interface IngredientDao {


    public List<Ingredient> getAllIngredients();
    public List<Ingredient> getEmptyIngredients();
    public List<Ingredient> getIngredientsByItemId(int itemId);
    public List<Integer> addIngredientsToItem(Item item);
    public List<Integer> getIngredientIdsByItemId(int itemId);
}

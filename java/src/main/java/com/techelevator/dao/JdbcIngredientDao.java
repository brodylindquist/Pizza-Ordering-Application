package com.techelevator.dao;


import com.techelevator.exception.DaoException;

import com.techelevator.model.Item;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SqlReturnResultSet;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import com.techelevator.model.Ingredient;
import java.util.ArrayList;
import java.util.List;

@Component
public class JdbcIngredientDao implements IngredientDao{

    private final JdbcTemplate jdbcTemplate;

    public JdbcIngredientDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    public List<Ingredient> getAllIngredients(){
        List<Ingredient> ingredients = new ArrayList<>();
        String sql = "SELECT * FROM ingredient;";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql);
            while (results.next()) {
                ingredients.add(mapRowToIngredient(results));
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
        return ingredients;
    }

    public List<Ingredient> getEmptyIngredients(){
        List<Ingredient> ingredients = new ArrayList<>();
        String sql = "SELECT * FROM ingredient WHERE quantity = 0;";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql);
            while (results.next()) {
                ingredients.add(mapRowToIngredient(results));
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
        return ingredients;
    }

    public List<Ingredient> getIngredientsByItemId(int itemId){
        List<Ingredient> ingredients = new ArrayList<>();
        String sql = "SELECT ing.* FROM item it " +
                "JOIN item_ingredient ii ON it.id = ii.item_id " +
                "JOIN ingredient ing ON ing.id = ii.ingredient_id " +
                "WHERE it.id = ?";
        try {
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql, itemId);
            while(result.next()){
                ingredients.add(mapRowToIngredient(result));
            }
            return ingredients;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public List<Integer> getIngredientIdsByItemId(int itemId){
        List<Integer> ingredients = new ArrayList<>();
        String sql = "SELECT ing.id FROM item it " +
                "JOIN item_ingredient ii ON it.id = ii.item_id " +
                "JOIN ingredient ing ON ing.id = ii.ingredient_id " +
                "WHERE it.id = ?";
        try {
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql, itemId);
            while(result.next()){
                ingredients.add(result.getInt("id"));
            }
            return ingredients;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public Ingredient getIngredientById(int id){
        String sql = "SELECT * FROM ingredient WHERE id = ?";
        Ingredient ingredient = null;
        try {
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql, id);
            if(result.next()){
                ingredient = mapRowToIngredient(result);
            }
            return ingredient;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public List<Integer> addIngredientsToItem(Item item){
        String sql = "INSERT INTO item_ingredient (item_id, ingredient_id) VALUES (?, ?)";
        try {
            for (int ingredientId : item.getIngredients()){
                Ingredient ingredient = getIngredientById(ingredientId);
                jdbcTemplate.update(sql, item.getId(), ingredient.getId());
            }
            //add extra ingredient based on item type (L pizza base, wings, etc.)
            return item.getIngredients();
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        } catch (NullPointerException e) {
            return new ArrayList<Integer>();
        }
    }



    public Ingredient deactivateingredient(Ingredient ingredient){
        try {
            String sql = "UPDATE ingredient SET status = 'False' WHERE id = ? RETURNING status;";
            ingredient.setActive(jdbcTemplate.queryForObject(sql, boolean.class, ingredient.getId()));
            return ingredient;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        } catch (NullPointerException e) {
            return null;
        }
    }

    public Ingredient activateIngredient(Ingredient ingredient){
        try {
            String sql = "UPDATE ingredient SET status = 'True' WHERE id = ? RETURNING status;";
            ingredient.setActive(jdbcTemplate.queryForObject(sql, boolean.class, ingredient.getId()));
            return ingredient;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        } catch (NullPointerException e) {
            return null;
        }
    }

    private Ingredient mapRowToIngredient(SqlRowSet sql){
        return new Ingredient(
                sql.getInt("id"),
                sql.getString("name"),
                sql.getString("type"),
                sql.getBigDecimal("price"),
                sql.getInt("quantity"),
                sql.getString("status").equals("True")

        );
    }

}

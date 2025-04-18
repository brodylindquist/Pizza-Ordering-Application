package com.techelevator.dao;


import com.techelevator.exception.DaoException;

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

public class JdbcIngredientDao {

    private final JdbcTemplate jdbcTemplate;

    public JdbcIngredientDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    public List<Ingredient> getIngredientListByPizzaId(int id){
        List<Ingredient> toppings = new ArrayList<>();
        String sql = "SELECT * FROM ingredient i " +
                "JOIN pizza_ingredient pi ON pi.ingredient_id = i.id" +
                "JOIN pizza p ON p.id = pi.pizza_id" +
                "WHERE p.id = ?";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql, id);
            while (results.next()) {
                toppings.add(mapRowToIngredient(results));
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
        return toppings;
    }

    public List<Ingredient> getAllIngredients(){
        List<Ingredient> ingredients = new ArrayList<>();
        String sql = "SELECT * FROM ingredients;";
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

    private Ingredient mapRowToIngredient(SqlRowSet sql){
        return new Ingredient(
                sql.getInt("id"),
                sql.getString("name"),
                sql.getInt("price"),
                sql.getInt("quantity")
        );
    }

}

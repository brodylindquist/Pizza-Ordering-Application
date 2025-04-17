package com.techelevator.dao;


import com.techelevator.exception.DaoException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import com.techelevator.model.Pizza;

import java.util.ArrayList;
import java.util.List;

public class jdbcPizzaDao {
     private Pizza pizza = new Pizza();

    private final JdbcTemplate jdbcTemplate;

    public jdbcPizzaDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    private List<Pizza> getSpecialtyPizzas(){
         List<Pizza> spPizza = new ArrayList<>();
         String sql = "SELECT pizza_name, topping_name FROM pizza JOIN pizza_topping ON pizza.pizza_id = pizza_topping.pizza_id WHERE pizza_name IS NOT NULL ";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql);
            while (results.next()) {
                
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }



         return spPizza;
     }
}

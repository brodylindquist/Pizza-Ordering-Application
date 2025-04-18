package com.techelevator.dao;


import com.techelevator.exception.DaoException;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SqlReturnResultSet;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import com.techelevator.model.Topping;
import java.util.ArrayList;
import java.util.List;

public class JdbcToppingDao {

    private final JdbcTemplate jdbcTemplate;

    public JdbcToppingDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    public List<Topping> getToppingListByPizzaId(int id){
        List<Topping> toppings = new ArrayList<>();
        String sql = "SELECT * FROM toppings t " +
                "JOIN pizza_topping pt ON pt.topping_id = t.topping_id" +
                "JOIN pizza p ON p.pizza_id = pt.pizza_id" +
                "WHERE p.pizza_id = ?";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql, id);
            while (results.next()) {
                toppings.add(mapRowToTopping(results));
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
        return toppings;
    }

    public List<Topping> getAllToppings(){
        List<Topping> toppings = new ArrayList<>();
        String sql = "SELECT * FROM toppings";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql);
            while (results.next()) {
                toppings.add(mapRowToTopping(results));
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
        return toppings;
    }

    private Topping mapRowToTopping(SqlRowSet sql){
        return new Topping(
                sql.getInt("topping_id"),
                sql.getString("name"),
                sql.getInt("topping_price")
        );
    }

}

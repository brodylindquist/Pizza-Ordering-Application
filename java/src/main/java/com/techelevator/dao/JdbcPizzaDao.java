package com.techelevator.dao;


import com.techelevator.exception.DaoException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SqlReturnResultSet;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import com.techelevator.model.Pizza;

import java.util.ArrayList;
import java.util.List;

public class JdbcPizzaDao implements PizzaDao {
    private final JdbcTemplate jdbcTemplate;

    public JdbcPizzaDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public List<Pizza> getSpecialtyPizzas(){
         List<Pizza> spPizza = new ArrayList<>();
         String sql = "SELECT * FROM pizza WHERE creator IS NULL";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql);
            while (results.next()) {
                spPizza.add(mapRowToPizza(results));
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
         return spPizza;
    }
    @Override
    public Pizza getPizzaById(int id){
        try {
            String sql = "SELECT * FROM pizza WHERE pizza_id = ?";
            return jdbcTemplate.queryForObject(sql, Pizza.class, id);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }
    @Override
    public Pizza createCustomPizza(int saleId, int sizeId, Double price, String name){
        try {
            String sql = "INSERT INTO pizza (sale_id, size_id, pizza_price, pizza_name) " +
                    "VALUES (?, ?, ?, ?) RETURNING pizza_id";
            int id = jdbcTemplate.queryForObject(sql, int.class, saleId, sizeId, price, name);
            return new Pizza(saleId, id, sizeId, price, name);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    private Pizza mapRowToPizza(SqlRowSet sql){
        Pizza result = new Pizza(
                sql.getInt("sale_id"),
                sql.getInt("pizza_id"),
                sql.getInt("size_id"),
                sql.getDouble("pizza_price"),
                sql.getString("pizza_name")
        );
        return result;
    }
}

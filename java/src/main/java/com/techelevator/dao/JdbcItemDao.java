package com.techelevator.dao;


import com.techelevator.exception.DaoException;
import com.techelevator.model.Ingredient;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SqlReturnResultSet;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import com.techelevator.model.Item;

import java.util.ArrayList;
import java.util.List;

@Component
public class JdbcItemDao implements ItemDao {
    private final JdbcTemplate jdbcTemplate;

    public JdbcItemDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public List<Item> getSpecialtyItems(){
         List<Item> spItems = new ArrayList<>();
         String sql = "SELECT * FROM item WHERE name IS NOT NULL";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql);
            while (results.next()) {
                spItems.add(mapRowToItem(results));
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
         return spItems;
    }
    @Override
    public Item getItemById(int id){
        try {
            String sql = "SELECT * FROM item WHERE id = ?";
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql, id);
            if (result.next()){
                return mapRowToItem(result);
            }
            return null;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }
    @Override
    public Item createCustomItem(String type, String name){
        try {
            String sql = "INSERT INTO item (type, name, price) " +
                    "VALUES (?, ?, ?) RETURNING id";

            double price = 0;
            price = switch (type) {
                case "S" -> 8.00;
                case "M" -> 10.00;
                case "L" -> 12.00;
                default -> 0;
            };

            int id = jdbcTemplate.queryForObject(sql, int.class, type, name, price);
            return new Item(id, type, name, price);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    @Override
    public Item createMenuItem(String type, String name, String img, Double price){
        try {
            String sql = "INSERT INTO item (type, name, img, price) " +
                    "VALUES (?, ?, ?, ?) RETURNING id";
            int id = jdbcTemplate.queryForObject(sql, int.class, type, name, img, price);
            return new Item(id, type, name, price);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }


    private Item mapRowToItem(SqlRowSet result){

        return new Item(
                result.getInt("id"),
                result.getString("type"),
                result.getString("name"),
                result.getDouble("price")
        );
    }
}

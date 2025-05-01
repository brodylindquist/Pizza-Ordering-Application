package com.techelevator.dao;


import com.techelevator.exception.DaoException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.stereotype.Component;

import com.techelevator.model.Item;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Component
public class JdbcItemDao implements ItemDao {
    private final JdbcTemplate jdbcTemplate;

    public JdbcItemDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public List<Item> getAllItems(){
         List<Item> allItems = new ArrayList<>();
         String sql = "SELECT * FROM item WHERE name IS NOT NULL ORDER BY id ASC";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql);
            while (results.next()) {
                allItems.add(mapRowToItem(results, jdbcTemplate));
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
         return allItems;
    }

    @Override
    public List<Item> getSpecialtyItems(){
        List<Item> spItems = new ArrayList<>();
        String sql = "SELECT * FROM item WHERE specialty = 'true' ORDER BY id ASC";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql);
            while (results.next()) {
                spItems.add(mapRowToItem(results, jdbcTemplate));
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
                return mapRowToItem(result, jdbcTemplate);
            }
            return null;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }
    @Override
    public Item updateItemById(int id){
        Item updatedItem = getItemById(id);
        try {
            if (updatedItem.isActive())
                {
                    String sql = "UPDATE item SET active = 'False' WHERE id = ? RETURNING active;";
                    SqlRowSet result = jdbcTemplate.queryForRowSet(sql, id);
                }else{
                    String sql = "UPDATE item SET active = 'True' WHERE id = ? RETURNING active;";
                    SqlRowSet result = jdbcTemplate.queryForRowSet(sql, id);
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
            return new Item(id, type, name, BigDecimal.valueOf(price), name, true);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    @Override
    public Item createMenuItem(String type, String name, String img, BigDecimal price){
        try {
            String sql = "INSERT INTO item (type, name, img, price) " +
                    "VALUES (?, ?, ?, ?) RETURNING id";
            int id = jdbcTemplate.queryForObject(sql, int.class, type, name, img, price);
            return new Item(id, type, name, price, img, true);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        } catch (NullPointerException e) {
            return null;
        }
    }

    public Item deactivateItem(Item item){
        try {
            String sql = "UPDATE item SET active = 'False' WHERE id = ? RETURNING active;";
            item.setActive(jdbcTemplate.queryForObject(sql, boolean.class, item.getId()));
            return item;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        } catch (NullPointerException e) {
            return null;
        }
    }

    public Item activateItem(Item item){
        try {
            String sql = "UPDATE item SET active = 'True' WHERE id = ? RETURNING active;";
            item.setActive(jdbcTemplate.queryForObject(sql, boolean.class, item.getId()));
            return item;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        } catch (NullPointerException e) {
            return null;
        }
    }


    public static Item mapRowToItem(SqlRowSet result, JdbcTemplate jdbcTemplate){
        Item item = new Item(
                result.getInt("id"),
                result.getString("type"),
                result.getString("name"),
                result.getBigDecimal("price"),
                result.getString("img"),
                result.getString("active").equals("True")
        );
        System.out.println(result.getString("img"));
        String sql = "SELECT i.id FROM ingredient i " +
                "JOIN item_ingredient ii ON ii.ingredient_id = i.id " +
                "WHERE ii.item_id = ?";
        SqlRowSet result2 = jdbcTemplate.queryForRowSet(sql, result.getInt("id"));
        while(result2.next()){
            item.addIngredient(result2.getInt("id"));
        }
        return item;
    }
}

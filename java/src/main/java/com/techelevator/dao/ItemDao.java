package com.techelevator.dao;

import com.techelevator.exception.DaoException;
import com.techelevator.model.Item;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.support.rowset.SqlRowSet;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public interface ItemDao {
    List<Item> getAllItems();

    List<Item> getSpecialtyItems();

    Item getItemById(int id);

    Item updateItemById(int id);

    Item createCustomItem(String type, String name);

    Item createMenuItem(String type, String name, String img, BigDecimal price);
    public Item deactivateItem(Item item);
    public Item activateItem(Item item);







}

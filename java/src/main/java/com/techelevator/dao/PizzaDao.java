package com.techelevator.dao;

import com.techelevator.exception.DaoException;
import com.techelevator.model.Pizza;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.support.rowset.SqlRowSet;

import java.util.ArrayList;
import java.util.List;

public interface PizzaDao {
    public List<Pizza> getSpecialtyPizzas();

     Pizza getPizzaById(int id);

    Pizza createCustomPizza(int saleId, int sizeId, Double price, String name);







}

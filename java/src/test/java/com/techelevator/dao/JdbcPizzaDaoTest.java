package com.techelevator.dao;

import com.techelevator.exception.DaoException;
import com.techelevator.model.RegisterUserDto;
import com.techelevator.model.Pizza;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.rowset.SqlRowSet;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

public class JdbcPizzaDaoTest extends BaseDaoTest {
    protected static final Pizza Pizza_1 = new Pizza(1, 1, 1, 1.00, "Deluxe");
    protected static final Pizza Pizza_2 = new Pizza(2, 2, 2, 5.00, "2");
    private static final Pizza Pizza_3 = new Pizza(1, 2, 2, 10.00, "3");

    private JdbcPizzaDao sut;

    @BeforeEach
    public void setup() {
        JdbcTemplate jdbcTemplate = new JdbcTemplate(dataSource);
        sut = new JdbcPizzaDao(jdbcTemplate);
    }

    @Test
    public void PrintSpecialtyPizzas() {
      List<Pizza> sp =  sut.getSpecialtyPizzas();
      for(Pizza p : sp){
          System.out.println(p.getName());
      }
    }

    @Test
    public void CreatePizzaTest() {
        System.out.println(sut.createCustomPizza(1, 1, 1.00, "Deluxe"));
    }
}

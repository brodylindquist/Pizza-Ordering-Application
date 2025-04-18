package com.techelevator.dao;

import com.techelevator.exception.DaoException;
import com.techelevator.model.RegisterUserDto;
import com.techelevator.model.Item;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.rowset.SqlRowSet;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

public class JdbcPizzaDaoTest extends BaseDaoTest {
    protected static final Item Pizza_1 = new Item(1, "L", "Deluxe");
    protected static final Item Pizza_2 = new Item(2, "M","2");
    private static final Item Pizza_3 = new Item(2, "S", "3");

    private JdbcItemDao sut;

    @BeforeEach
    public void setup() {
        JdbcTemplate jdbcTemplate = new JdbcTemplate(dataSource);
        sut = new JdbcItemDao(jdbcTemplate);
    }

    @Test
    public void PrintSpecialtyPizzas() {
      List<Item> sp =  sut.getSpecialtyItems();
      for(Item p : sp){
          System.out.println(p.getName());
      }
    }

    @Test
    public void CreatePizzaTest() {
        System.out.println(sut.createCustomItem( "L","Deluxe"));
    }
}

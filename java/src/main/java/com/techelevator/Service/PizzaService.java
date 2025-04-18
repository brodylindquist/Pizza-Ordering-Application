package com.techelevator.Service;

import com.techelevator.dao.PizzaDao;
import com.techelevator.model.Pizza;

import java.security.Principal;
import java.util.ArrayList;
import java.util.List;

public class PizzaService {
    private final PizzaDao pizzaDao;

    public PizzaService(PizzaDao pizzaDao) {
        this.pizzaDao = pizzaDao;
    }

}

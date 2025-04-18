package com.techelevator.controller;
import com.techelevator.dao.UserDao;
import com.techelevator.exception.DaoException;
import com.techelevator.model.Pizza;
import com.techelevator.model.User;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import com.techelevator.dao.PizzaDao;

@RestController
@CrossOrigin
@RequestMapping(path = "/Pizzas")
public class PizzaController {

    private final PizzaDao pizzaDao;

    public PizzaController(PizzaDao pizzaDao) {
        this.pizzaDao = pizzaDao;
    }

    //@RequestMapping(path = "/SpecialtiyPizzas", method = RequestMethod.GET);
    public List<Pizza> getSpecialtiyPizzas(){
        List<Pizza> specialtyPizza = new ArrayList<>();
        try {
            specialtyPizza = pizzaDao.getSpecialtyPizzas();
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }

        return specialtyPizza;
    }

    //@RequestMapping(path = "/CreatePizza", method = RequestMethod.GET);
    public Pizza createPizza(@RequestBody Pizza newPizza){
        Pizza createdPizza = new Pizza();
        try {
            createdPizza = pizzaDao.createCustomPizza(newPizza.getSaleId(), newPizza.getSizeId(), newPizza.getPrice(),newPizza.getName());
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }

        return createdPizza;
    }
}

package com.techelevator.controller;
import com.techelevator.dao.UserDao;
import com.techelevator.dao.ItemDao;
import com.techelevator.exception.DaoException;
import com.techelevator.model.Item;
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

@RestController
@CrossOrigin
@RequestMapping(path = "/Pizzas")
public class ItemController {

    private ItemDao itemDao;

    public ItemController(ItemDao itemDao) {
        this.itemDao = itemDao;
    }

    @RequestMapping(path = "/SpecialtyPizzas", method = RequestMethod.GET)
    public List<Item> getSpecialtyItems(){
        List<Item> specialtyItems = new ArrayList<>();
        try {
            specialtyItems = itemDao.getSpecialtyItems();
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }

        return specialtyItems;
    }

    @RequestMapping(path = "/CreateItem", method = RequestMethod.GET)
    public Item createPizza(@RequestBody Item newPizza){
        Item createdItem = new Item();
        try {
            createdItem = itemDao.createCustomItem(newPizza.getType(), newPizza.getName());
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }

        return createdItem;
    }

    @RequestMapping(path = "/getItemByID/{id}", method = RequestMethod.GET)
    public Item getItemById(@RequestParam int id){
        Item item = new Item();
        try {
            item = itemDao.getItemById(id);
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }

        return item;
    }

    @RequestMapping(path = "/CreateMenuItem", method = RequestMethod.GET)
    public Item createMenuItem(@RequestBody Item newItem){
        Item createdItem = new Item();
        try {
            createdItem = itemDao.createMenuItem(newItem.getType(), newItem.getName(), newItem.getPrice(), newItem.getImg());
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }

        return createdItem;
    }

    @RequestMapping(path = "/ping", method = RequestMethod.GET)
    public Item ping(@RequestBody Item item){
        return item;
    }
}

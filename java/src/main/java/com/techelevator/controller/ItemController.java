package com.techelevator.controller;
import com.techelevator.dao.SaleDao;
import com.techelevator.dao.UserDao;
import com.techelevator.dao.ItemDao;
import com.techelevator.dao.IngredientDao;
import com.techelevator.exception.DaoException;
import com.techelevator.model.Ingredient;
import com.techelevator.model.Item;
import com.techelevator.model.Sale;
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
    private IngredientDao ingredientDao;
    private SaleDao saleDao;

    public ItemController(ItemDao itemDao, IngredientDao ingredientDao, SaleDao saleDao) {
        this.itemDao = itemDao;
        this.ingredientDao = ingredientDao;
        this.saleDao = saleDao;
    }

    @RequestMapping(path = "/AllItems", method = RequestMethod.GET)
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

    @RequestMapping(path = "/CustomPizza", method = RequestMethod.GET)
    public Item createPizza(@RequestBody Item newPizza){
        Item createdPizza = createMenuItem(newPizza);

        //add pizza to order

        return createdPizza;
    }

    @RequestMapping(path = "/CreateMenuItem", method = RequestMethod.GET)
    public Item createMenuItem(@RequestBody Item newItem){
        Item createdItem = new Item();
        try {
            createdItem = itemDao.createMenuItem(newItem.getType(), newItem.getName(), newItem.getImg());
            ingredientDao.addIngredientsToItem(newItem);
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }

        return createdItem;
    }

    @RequestMapping(path = "/createSale", method = RequestMethod.POST)
    public Sale createSale(@RequestBody Sale newSale){
        saleDao.createSale(newSale);
        for (Item item : newSale.getItems()){
            saleDao.linkSaleToItems(newSale, item);
        }
        return newSale;
    }

    @RequestMapping(path = "/{saleId}/addItem", method = RequestMethod.POST)
    public Sale addItemToSale(@RequestBody Item newItem, @RequestParam int saleId){
        saleDao.linkSaleToItems(saleDao.getSaleById(saleId), newItem);
        return saleDao.getSaleById(saleId);
    }

    @RequestMapping(path = "/{saleId}/removeItem/{itemId}", method = RequestMethod.DELETE)
    public Sale removeItemFromSale(@RequestParam int saleId, @RequestParam int itemId){
        saleDao.removeItemFromSale(saleId, itemId);
        return saleDao.getSaleById(saleId);
    }

    public double getSalePrice(Sale sale) {
        double sum = 0.00;
        for (Item item : sale.getItems()){
            for (Ingredient ingredient : ingredientDao.getIngredientsByItemId(item.getId())){
                sum += ingredient.getPrice();
            }
        }
        return sum;
    }

    @RequestMapping(path = "/{saleId}/checkout", method = RequestMethod.PUT)
    public Sale checkout(@RequestParam int saleId){
        Sale sale = saleDao.getSaleById(saleId);
        sale.setStatus("Complete");
        //payment stuff goes here
        return sale;
    }

    @RequestMapping(path = "/{saleId}/cancel", method = RequestMethod.PUT)
    public Sale cancelSale(@RequestParam int saleId){
        Sale sale = saleDao.getSaleById(saleId);
        sale.setStatus("Cancelled");
        return sale;
    }

    @RequestMapping(path = "/homePic", method = RequestMethod.GET)
    public String getHomePic(@RequestBody String address){
        //3rd party API nonsense
        return "pic url here";
    }

    @RequestMapping(path = "/ping", method = RequestMethod.GET)
    public Item ping(@RequestBody Item item){
        return item;
    }
}

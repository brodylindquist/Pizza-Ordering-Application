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
import jakarta.validation.constraints.Null;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;


//@PreAuthorize("isAuthenticated()")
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
    public Item getItemById(@PathVariable int id){
        System.out.println("request recieved");
        Item item = new Item();
        try {
            item = itemDao.getItemById(id);
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }

        return item;
    }

    @RequestMapping(path = "/AllIngredients", method = RequestMethod.GET)
    public List <Ingredient> getIngredientsList(){
        List<Ingredient> ingredients = new ArrayList<>();
        try {
            ingredients = ingredientDao.getAllIngredients();
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }
        return ingredients;
    }

    @RequestMapping(path = "/CustomPizza", method = RequestMethod.POST)
    public Item createPizza(@RequestBody Item newPizza){
        Item createdPizza = createMenuItem(newPizza);

        //add pizza to order

        return createdPizza;
    }


    @RequestMapping(path = "/CreateMenuItem", method = RequestMethod.POST)
    public Item createMenuItem(@RequestBody Item newItem){
        Item createdItem = new Item();
        try {
            createdItem = itemDao.createMenuItem(newItem.getType(), newItem.getName(), newItem.getImg(), newItem.getItemPrice());
            createdItem.setIngredients(newItem.getIngredients());
            ingredientDao.addIngredientsToItem(createdItem);
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }

        return createdItem;
    }


    @RequestMapping(path = "/createSale", method = RequestMethod.POST)
    public Sale createSale(@RequestBody Sale newSale){
         Sale createdSale = saleDao.createSale(newSale);
         createdSale.setItems(newSale.getItems());
        try {
            for (Item item : createdSale.getItems()) {
                saleDao.linkSaleToItems(createdSale, item);
            }
        } catch (NullPointerException e) {

        }
        return createdSale;
    }

    @RequestMapping(path = "/{saleId}/addItem", method = RequestMethod.POST)        //for custom pizzas
    public Sale addItemToSale(@RequestBody Item newItem, @PathVariable int saleId){
        if (saleDao.getSaleById(saleId) != null) {
            newItem = createMenuItem(newItem);
            saleDao.linkSaleToItems(saleDao.getSaleById(saleId), newItem);
        }
        return saleDao.getSaleById(saleId);
    }

    @RequestMapping(path = "/{saleId}/removeItem/{itemId}", method = RequestMethod.DELETE)
    public Sale removeItemFromSale(@PathVariable int saleId, @PathVariable int itemId){
        saleDao.removeItemFromSale(saleId, itemId);
        return saleDao.getSaleById(saleId);
    }

    @RequestMapping(path = "/getSalePrice", method = RequestMethod.GET)
    public double getSalePrice(Sale sale) {
        double sum = 0.00;
        for (Item item : sale.getItems()){
            sum += item.getItemPrice();
            for (Ingredient ingredient : ingredientDao.getIngredientsByItemId(item.getId())){
                sum += ingredient.getPrice();
            }
        }
        return sum;
    }


    @RequestMapping(path = "/{saleId}/checkout", method = RequestMethod.PUT)
    public Sale checkout(@PathVariable int saleId){
        saleDao.completeSale(saleId);
        return saleDao.getSaleById(saleId);
    }


    @RequestMapping(path = "/{saleId}/cancel", method = RequestMethod.PUT)
    public Sale cancelSale(@PathVariable int saleId){
        saleDao.cancelSale(saleId);
        return saleDao.getSaleById(saleId);
    }

    @RequestMapping(path = "/allSales", method = RequestMethod.GET)
    public List<Sale> allSales(){



            return saleDao.getAllSales();
}
    @RequestMapping(path = "/pending", method = RequestMethod.GET)
    public List<Sale> pendingSales(){
        return saleDao.getPendingSales();
    }

    @RequestMapping(path = "/completedSales", method = RequestMethod.GET)
    public List<Sale> completedSales(){
        return saleDao.getCompletedSales();
    }

    @RequestMapping(path = "/readySales", method = RequestMethod.GET)
    public List<Sale> readySales(){
        return saleDao.getReadySales();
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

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

import java.math.BigDecimal;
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
    public List<Item> getAllItems(){
        List<Item> allItems = new ArrayList<>();
        try {
            allItems = itemDao.getAllItems();
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }
        List<Item> preparedItems = new ArrayList<>();
        for (Item item : allItems){
           // System.out.println(Item.getImg());
            preparedItems.add(prepareItem(item));
        }
        return preparedItems;
    }

    @RequestMapping(path = "/SpecialtyItems", method = RequestMethod.GET)
    public List<Item> getSpecialtyItems(){
        List<Item> specialtyItems = new ArrayList<>();
        try {
            specialtyItems = itemDao.getSpecialtyItems();
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }
        List<Item> preparedItems = new ArrayList<>();
        for (Item item : specialtyItems){
            preparedItems.add(prepareItem(item));
        }
        return preparedItems;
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

        return prepareItem(item);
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

        return prepareItem(createdPizza);
    }
    @RequestMapping(path = "/update/{id}", method = RequestMethod.PUT)
    public Item updatePizza(@PathVariable int id){
        System.out.println( "Item Id: "+ id);
        System.out.println( "preStatus of item: " + getItemById(id).isActive());
        itemDao.updateItemById(id);
        Item createdPizza = getItemById(id);
        System.out.println("item status: "+ createdPizza.isActive());
        //add pizza to order

        return prepareItem(createdPizza);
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

        return prepareItem(createdItem);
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
        return prepareSale(createdSale);
    }

    @RequestMapping(path = "/{saleId}/addItem", method = RequestMethod.POST)        //for custom pizzas
    public Sale addItemToSale(@RequestBody Item newItem, @PathVariable int saleId){
        Sale sale = null;
        if (saleDao.getSaleById(saleId) != null) {
            newItem = createMenuItem(newItem);
            sale = saleDao.getSaleById(saleId);
            saleDao.linkSaleToItems(sale, newItem);
        }
        return prepareSale(sale);
    }

    @RequestMapping(path = "/{saleId}/removeItem/{itemId}", method = RequestMethod.DELETE)
    public Sale removeItemFromSale(@PathVariable int saleId, @PathVariable int itemId){
        saleDao.removeItemFromSale(saleId, itemId);
        return prepareSale(saleDao.getSaleById(saleId));
    }

    public Sale prepareSale(Sale sale) {
        Sale newSale = new Sale(sale);
        newSale.setItems(new ArrayList<Item>());
        BigDecimal sum = BigDecimal.valueOf(0.00);
        for (Item item : sale.getItems()){
            Item newItem = prepareItem(item);
            sum = sum.add(newItem.getItemPrice());
            newSale.addItem(newItem);
        }
        newSale.setPrice(sum);
        System.out.println("sale: "+sum);
        return newSale;
    }

    public Item prepareItem(Item item){
        Item newItem = new Item(item);
        BigDecimal sum = newItem.getItemPrice();
        for (Ingredient ingredient : ingredientDao.getIngredientsByItemId(newItem.getId())){
            sum = sum.add(ingredient.getPrice());
        }
        newItem.setPrice(sum);
        return newItem;
    }


    @RequestMapping(path = "/{saleId}/checkout", method = RequestMethod.PUT)
    public Sale checkout(@PathVariable int saleId, @RequestBody String paymentInfo){
        saleDao.completeSale(saleId, paymentInfo);
        return prepareSale(saleDao.getSaleById(saleId));
    }


    @RequestMapping(path = "/{saleId}/cancel", method = RequestMethod.PUT)
    public Sale cancelSale(@PathVariable int saleId){
        saleDao.cancelSale(saleId);
        return prepareSale(saleDao.getSaleById(saleId));
    }

    @RequestMapping(path = "/updateSalesStatus/{saleId}/{newStatus}", method = RequestMethod.PUT)
    public Sale updateSaleStatus(@PathVariable int saleId, @PathVariable  String newStatus){
        saleDao.updateSaleStatus(saleId, newStatus);
        return prepareSale(saleDao.getSaleById(saleId));
    }

    @RequestMapping(path = "/{itemId}/deactivate", method = RequestMethod.PUT)
    public Item deactivateItem(@PathVariable int itemId){
        return prepareItem(itemDao.deactivateItem(itemDao.getItemById(itemId)));
    }

    @RequestMapping(path = "/{itemId}/activate", method = RequestMethod.PUT)
    public Item activateItem(@PathVariable int itemId){
        return prepareItem(itemDao.activateItem(itemDao.getItemById(itemId)));
    }

    @RequestMapping(path = "/allSales", method = RequestMethod.GET)
    public List<Sale> allSales(){
        List<Sale> preparedSales = new ArrayList<>();
        for (Sale sale : saleDao.getAllSales()){
            preparedSales.add(prepareSale(sale));
        }
        return preparedSales;
}
    @RequestMapping(path = "/pending", method = RequestMethod.GET)
    public List<Sale> pendingSales(){
        List<Sale> preparedSales = new ArrayList<>();
        for (Sale sale : saleDao.getPendingSales()){
            preparedSales.add(prepareSale(sale));
        }
        return preparedSales;
    }

    @RequestMapping(path = "/completedSales", method = RequestMethod.GET)
    public List<Sale> completedSales(){
        List<Sale> preparedSales = new ArrayList<>();

        preparedSales = saleDao.getCompletedSales();
//        for (Sale sale : saleDao.getCompletedSales()){
//            preparedSales.add(prepareSale(sale));
//        }
        return preparedSales;
    }

    @RequestMapping(path = "/readySales", method = RequestMethod.GET)
    public List<Sale> readySales(){
        List<Sale> preparedSales = new ArrayList<>();
        for (Sale sale : saleDao.getReadySales()){
            preparedSales.add(prepareSale(sale));
        }
        return preparedSales;
    }

    @RequestMapping(path = "/ping", method = RequestMethod.GET)
    public Item ping(@RequestBody Item item){
        return item;
    }

    @RequestMapping(path= "/UpdatedIngredient/{id}", method = RequestMethod.PUT)
    public Ingredient updateIngredient(@PathVariable int id){
        Ingredient updatedIngredient = ingredientDao.getIngredientById(id);

        if(updatedIngredient.isActive() == false){
            updatedIngredient = ingredientDao.activateIngredient(updatedIngredient);
        }else{
            updatedIngredient = ingredientDao.deactivateingredient(updatedIngredient);
        }
        return updatedIngredient;
    }
}

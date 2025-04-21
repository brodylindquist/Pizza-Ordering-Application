package com.techelevator.dao;

import com.techelevator.model.Item;
import com.techelevator.model.Sale;

public interface SaleDao {
    public Sale createSale(Sale newSale);
    public void linkSaleToItems(Sale newSale, Item item);
    public Sale getSaleById(int id);
    public void removeItemFromSale(int saleId, int itemId);

}

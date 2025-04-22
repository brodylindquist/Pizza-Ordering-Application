package com.techelevator.dao;

import com.techelevator.model.Item;
import com.techelevator.model.Sale;

import java.util.List;

public interface SaleDao {
    public Sale createSale(Sale newSale);
    public void linkSaleToItems(Sale newSale, Item item);
    public Sale getSaleById(int id);
    public void removeItemFromSale(int saleId, int itemId);
    public List<Sale> getPendingSales();
    public void cancelSale(int id);
    public void completeSale(int id);

}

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
    public List<Sale> getAllSales();
    public List<Sale> getCompletedSales();
    public List<Sale> getReadySales();
    public void cancelSale(int id);
    public void completeSale(int id, String paymentInfo);
    public void updateSaleStatus(int id, String newStatus);

}

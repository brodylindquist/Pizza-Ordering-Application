package com.techelevator.model;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class Sale {


    private int saleId;
    private String name;
    private String address;
    private String paymentInfo;
    private List<Item> items;
    private String status;
    private BigDecimal price = BigDecimal.valueOf(0.00);


    public Sale(int saleId, String name, String address, String paymentInfo, String status) {
        this.saleId = saleId;
        this.name = name;
        this.address = address;
        this.paymentInfo = paymentInfo;
        this.status = status;
        this.items = new ArrayList<Item>();
    }

    public Sale(Sale sale){
        this.saleId = sale.getSaleId();
        this.name = sale.getName();
        this.address = sale.getAddress();
        this.paymentInfo = sale.getPaymentInfo();
        this.status = sale.getStatus();
        this.items = sale.getItems();
    }

    public Sale() {

    }

    public int getSaleId() {
        return saleId;
    }


    public String getAddress() {
        return address;
    }

    public List<Item> getItems() {
        return items;
    }


    public String getStatus() {
        return status;
    }

    public void setSaleId(int saleId) {
        this.saleId = saleId;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setItems(List<Item> items) {
        this.items = items;
        if (items == null){
            this.items = new ArrayList<Item>();
        }
    }

    public String getName() {
        return name;
    }

    public String getPaymentInfo() {
        return paymentInfo;
    }
    public void addItem(Item item){
        this.items.add(item);
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }
}

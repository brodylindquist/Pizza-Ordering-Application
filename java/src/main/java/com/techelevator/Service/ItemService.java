package com.techelevator.Service;

import com.techelevator.dao.ItemDao;
import com.techelevator.model.Item;

import java.security.Principal;
import java.util.ArrayList;
import java.util.List;

public class ItemService {
    private final ItemDao itemDao;

    public ItemService(ItemDao itemDao) {
        this.itemDao = itemDao;
    }

}

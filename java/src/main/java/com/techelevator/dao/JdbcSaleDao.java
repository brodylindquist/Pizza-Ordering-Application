package com.techelevator.dao;
import com.techelevator.exception.DaoException;
import com.techelevator.model.Item;
import com.techelevator.model.Sale;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import com.techelevator.exception.DaoException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SqlReturnResultSet;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

public class JdbcSaleDao {

    private final JdbcTemplate jdbcTemplate;

    public JdbcSaleDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    public Sale createSale(Sale newSale){
        Sale createdSale = new Sale();

        try {
            String sql = "INSERT INTO sale(id, cust_id, customer, is_delivery, address,  price, status) VALUES (?, ?, ?, ?, ?, ?, ?);";
            int id = jdbcTemplate.queryForObject(sql, int.class, newSale.getCustId(),
                    newSale.getCustomer(),
                    newSale.getDelivery(),
                    newSale.getAddress(),
                    newSale.getPrice(),
                    newSale.getStatus());
            return new Sale(id,
                    newSale.getCustId(),
                    newSale.getCustomer(),
                    newSale.getDelivery(),
                    newSale.getAddress(),
                    newSale.getPrice(),
                    newSale.getStatus());
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public void linkSaleToItems(Sale newSale){
        String sql = "INSERT INTO public.item_sale(item_id, sale_id) VALUES (?, ?);";
        for(Item item : newSale.getItems()){
            jdbcTemplate.queryForObject(sql, int.class, item.getId(),  newSale.getSaleId());
        }
    }



    private Sale mapToSale(SqlRowSet sql){
        return new Sale(
                sql.getInt("id"),
                sql.getInt("cust_id"),
                sql.getString("customer"),
                sql.getBoolean("is_delivery"),
                sql.getString("address"),
                sql.getDouble("price"),
                sql.getString("status")
        );
    }


}

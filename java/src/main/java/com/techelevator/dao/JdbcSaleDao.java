package com.techelevator.dao;
import com.techelevator.exception.DaoException;
import com.techelevator.model.Item;
import com.techelevator.model.Sale;
import org.springframework.boot.autoconfigure.batch.BatchProperties;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import com.techelevator.exception.DaoException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SqlReturnResultSet;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import com.techelevator.dao.JdbcItemDao;


import java.util.ArrayList;
import java.util.List;


@Component
public class JdbcSaleDao implements SaleDao{

    private final JdbcTemplate jdbcTemplate;

    public JdbcSaleDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    public Sale createSale(Sale newSale){
        Sale createdSale = new Sale();
        try {
            String sql = "INSERT INTO sale(address, status, cust_name, payment_info) VALUES (?, ?, ?, ?) RETURNING *;";
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql,
                    newSale.getAddress(),
                    newSale.getStatus(),
                    newSale.getName(),
                    newSale.getPaymentInfo());
            if (result.next()) {
                return mapToSale(result);
            } else return null;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public void linkSaleToItems(Sale newSale, Item item){
        try {
            String sql = "INSERT INTO public.item_sale(item_id, sale_id) VALUES (?, ?);";
            jdbcTemplate.update(sql, item.getId(),  newSale.getSaleId());
            newSale.addItem(item);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public Sale getSaleById(int id){
        Sale resultSale = null;
        try {
            String sql = "SELECT * FROM sale WHERE id = ?";
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql, id);
            if (result.next()){
                resultSale = mapToSale(result);
            }
            sql = "SELECT i.* FROM item i JOIN item_sale s ON s.item_id = i.id WHERE s.sale_id = ?";
            result = jdbcTemplate.queryForRowSet(sql, id);
            while (result.next()){
                resultSale.addItem(JdbcItemDao.mapRowToItem(result, jdbcTemplate));
            }
            return resultSale;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public void removeItemFromSale(int saleId, int itemId){
        Sale resultSale = null;
        try {
            String sql = "DELETE FROM item_sale WHERE sale_id = ? AND item_id = ?";
            jdbcTemplate.update(sql, saleId, itemId);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public List<Sale> getPendingSales(){
        List<Sale> resultSales = new ArrayList<>();
        try {
            String sql = "SELECT * FROM sale WHERE status = 'Pending'";
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql);
            while (result.next()){
                resultSales.add(mapToSale(result));
            }
            return resultSales;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public List<Sale> getAllSales(){
        List<Sale> resultSales = new ArrayList<>();
        try {
            String sql = "SELECT id FROM sale";
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql);
            while (result.next()){
                resultSales.add(getSaleById(result.getInt("id")));
            }
            return resultSales;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }
    public List<Sale> getCompletedSales(){
        List<Sale> resultSales = new ArrayList<>();
        try {
            String sql = "SELECT id FROM sale WHERE status = 'Complete'";
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql);
            while (result.next()){
                resultSales.add(getSaleById(result.getInt("id")));
            }
            return resultSales;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public List<Sale> getReadySales(){
        List<Sale> resultSales = new ArrayList<>();
        try {
            String sql = "SELECT id FROM sale WHERE status = 'Ready'";
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql);
            while (result.next()){
                resultSales.add(getSaleById(result.getInt("id")));
            }
            return resultSales;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public void completeSale(int id, String paymentInfo){
        try {
            String sql = "UPDATE sale SET status = 'Complete', payment_info = ? WHERE id = ?";
            jdbcTemplate.update(sql, paymentInfo, id);
            //payment stuff here
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public void cancelSale(int id){
        try {
            String sql = "UPDATE sale SET status = 'Cancelled' WHERE id = ?";
            jdbcTemplate.update(sql, id);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public void updateSaleStatus(int id, String newStatus){
        try {
            String sql = "UPDATE sale SET status = ? WHERE id = ?";
            jdbcTemplate.update(sql, newStatus, id);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    private Sale mapToSale(SqlRowSet sql){
        return new Sale(
                sql.getInt("id"),
                sql.getString("cust_name"),
                sql.getString("address"),
                sql.getString("payment_info"),
                sql.getString("status")
        );
    }

}

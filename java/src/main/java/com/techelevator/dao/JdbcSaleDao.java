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

@Component
public class JdbcSaleDao implements SaleDao{

    private final JdbcTemplate jdbcTemplate;

    public JdbcSaleDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    public Sale createSale(Sale newSale){
        Sale createdSale = new Sale();

        try {
            String sql = "INSERT INTO sale(customer_id, address, status) VALUES (?, ?, ?);";
            createdSale.setSaleId(jdbcTemplate.queryForObject(sql, int.class, newSale.getCustomerId(),
                    newSale.getAddress(),
                    newSale.getStatus()));
            return createdSale;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public void linkSaleToItems(Sale newSale, Item item){
        try {
            String sql = "INSERT INTO public.item_sale(item_id, sale_id) VALUES (?, ?);";
            jdbcTemplate.update(sql, item.getId(),  newSale.getSaleId());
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
                mapToSale(result);
            }
            return resultSale;
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }

    public void removeItemFromSale(int saleId, int itemId){
        Sale resultSale = null;
        try {
            String sql = "DELETE FROM sale_item WHERE sale_id = ? AND item_id = ?";
            SqlRowSet result = jdbcTemplate.queryForRowSet(sql, saleId, itemId);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
    }


    private Sale mapToSale(SqlRowSet sql){
        return new Sale(
                sql.getInt("id"),
                sql.getInt("customer_id"),
                sql.getString("address"),
                sql.getString("status")
        );
    }


}

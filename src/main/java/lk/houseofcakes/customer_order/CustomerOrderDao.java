package lk.houseofcakes.customer_order;

import lk.houseofcakes.employee.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CustomerOrderDao extends JpaRepository<CustomerOrder, Integer> {

    @Query(value = "SELECT lpad(max(co.code) +1, 8, 0) as code FROM houseofcakes.customer_order as co;" , nativeQuery = true)
    public String getNextCode();

    @Query("select co from CustomerOrder co where co.customer_id.id=?1")
    public CustomerOrder getCustomernameByCustomer(Integer id);

    //define query for get customer order with selected column status new

//    @Query(value = "select new CustomerOrder (co.id, co.code, co.total_amount) from CustomerOrder co where co.customerorderstatus_id.id=1")
//    public List<CustomerOrder> getCorderNewlist();

    @Query(value = "SELECT co FROM CustomerOrder co WHERE (co.customerorderstatus_id.id=5 or co.customerorderstatus_id.id=6) and co.id not in(SELECT pro.customer_order_id.id FROM Production pro where pro.productionstatus_id.id=1)")
    public List<CustomerOrder> getCorderPending();

    //define query for get Employee List Without User Account
    @Query(value = "SELECT co FROM CustomerOrder co WHERE co.id not in (SELECT cp.customer_order_id.id FROM CustomerPayment cp)")
    public List<CustomerOrder> getCorderlistWithoutCpayment();

    //define query for get Employee List Without User Account
//    @Query(value = "SELECT co FROM CustomerOrder co WHERE co.id not in (SELECT d.delivery_id.id FROM Delivery d)")
//    public List<CustomerOrder> getCorderlistWithoutDelivery();

    @Query(value = "SELECT * FROM houseofcakes.customer_order where delivery_required=1;" , nativeQuery = true)
    public List<CustomerOrder> getCorderlistDeliveryRequired();

    @Query(value = "select new CustomerOrder(count(co.id)) from CustomerOrder co")
    public CustomerOrder getAllOrdersCount();
    @Query(value = "select new CustomerOrder(count(co.id)) from CustomerOrder co where co.customerorderstatus_id.id=3")
    public CustomerOrder getPendingOrdersCount();

    @Query(value = "select new CustomerOrder(count(co.id)) from CustomerOrder co where co.customerorderstatus_id.id=5")
    public CustomerOrder getPCompleteOrdersCount();

    @Query(value = "select co from CustomerOrder co where co.customerorderstatus_id.id=3" )
    public List<CustomerOrder> getCorderlistPending();

    @Query(value = "select co from CustomerOrder co where (co.customerorderstatus_id.id=7)" )
    public List<CustomerOrder> getCorderlistPrepared();

    @Query(value = "select co from CustomerOrder co where (co.customerorderstatus_id.id=6)" )
    public List<CustomerOrder> getCorderlistConfimed();

}

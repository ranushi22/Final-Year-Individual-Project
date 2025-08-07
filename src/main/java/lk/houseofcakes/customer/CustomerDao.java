package lk.houseofcakes.customer;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface CustomerDao extends JpaRepository<Customer , Integer> {

    //define query for get customer code
    @Query(value = "SELECT lpad(max(c.code) +1, 8, 0) as code FROM houseofcakes.customer as c;" , nativeQuery = true)
    public String getNextCode();

    @Query(value = "SELECT c FROM Customer c WHERE c.mobile=?1")
    public Customer getCustomerByMobile(String mobile);
}

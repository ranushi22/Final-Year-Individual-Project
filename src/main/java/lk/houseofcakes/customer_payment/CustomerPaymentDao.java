package lk.houseofcakes.customer_payment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface CustomerPaymentDao extends JpaRepository<CustomerPayment, Integer> {

    //define query for get next code
    @Query(value = "SELECT lpad(max(cp.code) +1, 8, 0) as code FROM houseofcakes.customer_payment as cp;" , nativeQuery = true)
    public String getNextCode();
}

package lk.houseofcakes.supplier_payment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface SupplierPaymentDao extends JpaRepository<SupplierPayment, Integer> {

    //define query for get next code
    @Query(value = "SELECT lpad(max(sp.code) +1, 8, 0) as code FROM houseofcakes.supplier_payment as sp;" , nativeQuery = true)
    public String getNextCode();
}

package lk.houseofcakes.purchase_order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface PurchaseOrderDao extends JpaRepository<PurchaseOrder, Integer> {

    //define query for get next code
    @Query(value = "SELECT lpad(max(po.code) +1, 8, 0) as code FROM houseofcakes.purchase_order as po;" , nativeQuery = true)
    public String getNextCode();

  //get code and add year
//    @Query(value = "SELECT concat(year(current_date ()), lpad(substring(max(po.purchaseordercode),5)+1, 6, 0 )) FROM houseofcakes.purchaseorder as po where year(current_date ()) = year (po.addeddatetime);" , nativeQuery = true)
//    String getnextNumber();

    //
    @Query(value = "SELECT * FROM houseofcakes.purchase_order where purchasestatus_id=1;", nativeQuery = true)
    public List<PurchaseOrder> getRequestedPorderList();

    @Query(value = "SELECT * FROM houseofcakes.purchase_order where supplier_id=?1 and purchasestatus_id =1;", nativeQuery = true)
    List<PurchaseOrder> getPorderListbySupplier(Integer supplier_id);
}

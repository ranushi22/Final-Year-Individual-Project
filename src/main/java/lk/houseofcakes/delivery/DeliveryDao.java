package lk.houseofcakes.delivery;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface DeliveryDao extends JpaRepository<Delivery, Integer> {

    //define query for get next code
    @Query(value = "SELECT lpad(max(d.code) +1, 8, 0) as code FROM houseofcakes.delivery as d;" , nativeQuery = true)
    public String getNextCode();
}

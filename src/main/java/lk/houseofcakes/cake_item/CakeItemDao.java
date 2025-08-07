package lk.houseofcakes.cake_item;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CakeItemDao extends JpaRepository<CakeItem, Integer> {

    //define query for get cake item code
    @Query(value = "SELECT lpad(max(ci.code) +1, 8, 0) as code FROM houseofcakes.cake_item as ci;" , nativeQuery = true)
    public String getNextCode();

    //define query for get item with selected column
    @Query(value = "select new CakeItem(ci.id, ci.code, ci.name, ci.price) from CakeItem ci order by ci.id desc ")
    public List<CakeItem> getAvailableCakeList();

    //define query for get item with selected column
    //date genna gaddi status eka anuwa filter out karala genna gannawa
    @Query(value = "select new CakeItem(ci.id, ci.code, ci.name) from CakeItem ci where ci.cakeitemstatus_id.id=1")
    public List<CakeItem> findall();
}

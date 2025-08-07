package lk.houseofcakes.production;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface ProductionDao extends JpaRepository<Production, Integer> {

    //define query for get next code
    @Query(value = "SELECT lpad(max(p.code) +1, 8, 0) as code FROM houseofcakes.production as p;", nativeQuery = true)
    public String getNextCode();
}

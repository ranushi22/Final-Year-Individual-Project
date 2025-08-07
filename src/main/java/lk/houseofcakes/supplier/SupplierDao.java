package lk.houseofcakes.supplier;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface SupplierDao extends JpaRepository<Supplier , Integer> {

    // define query for get supplier code
    @Query(value = "SELECT lpad(max(s.code) +1, 8, 0) as code FROM houseofcakes.supplier as s;" , nativeQuery = true)
    public String getNextCode();

    // create query for get supplier by given name
    @Query("select s from Supplier s where s.name=?1")
    public Supplier getSupplierByName(String name);

    // create query for get supplier by given mobile
    @Query("select s from Supplier s where s.mobile=?1")
    public Supplier getSupplierByMobile(String mobile);

    // create query for get supplier by given email
    @Query("select s from Supplier s where s.email=?1")
    public Supplier getSupplierByEmail(String email);

    // create query for get status active suppliers
    @Query("select new Supplier(s.id, s.name) from Supplier s where s.supplierstatus_id.id=1")
    public List<Supplier> getActiveSupplierlist();

}

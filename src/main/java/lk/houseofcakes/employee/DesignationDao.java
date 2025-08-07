package lk.houseofcakes.employee;

import org.springframework.data.jpa.repository.JpaRepository;

// create designation interface and extend into jparepository <modalfile, datatype of PK>
public interface DesignationDao extends JpaRepository<Designation, Integer>{
    
}

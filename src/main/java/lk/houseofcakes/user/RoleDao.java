package lk.houseofcakes.user;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

// create designation interface and extend into jparepository <modalfile, datatype of PK>
public interface RoleDao extends JpaRepository<Role, Integer>{
    
    //create query for get roles without admin role
    @Query("select r from Role r where r.name <> 'Admin'")
    List<Role> getListWithoutAdmin();
}

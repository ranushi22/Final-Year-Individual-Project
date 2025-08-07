package lk.houseofcakes.privilege;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

// create designation interface and extend into jparepository <modalfile, datatype of PK>
public interface ModuleDao extends JpaRepository<Module, Integer>{
    

    //create query for get module by given role id
    @Query("select m from Module m where m.id not in (select p.module_id.id from Privilege p where p.role_id.id=?1)")
    public List<Module> getModuleByRole(Integer roleid);

//    @Query(value = "SELECT * FROM houseofcakes.module as m where m.id in(SELECT p.module_id FROM houseofcakes.privilege as p where p.sel=false and p.role_id in (SELECT uhr.role_id FROM houseofcakes.user_has_role as uhr where uhr.user_id in (SELECT u.id FROM houseofcakes.user as u where u.username=?1)));" , nativeQuery = true)
//    List<Module> getModuleByUser(String username);
}

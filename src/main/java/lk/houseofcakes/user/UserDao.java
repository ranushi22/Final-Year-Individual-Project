package lk.houseofcakes.user;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;


public interface UserDao extends JpaRepository<User , Integer> {
    

    //create query for get user by given user name
    @Query("select u from User u where u.username=?1")
    public User getUserByUserName(String username);

    //create query for get user by given employee
    @Query("select u from User u where u.employee_id.id=?1")
    public User getUserByEmployee(Integer id);

    //create
    @Query("select new User(u.id, u.username) from User u where u.id=?1")
    public User getById(Integer id);
} 

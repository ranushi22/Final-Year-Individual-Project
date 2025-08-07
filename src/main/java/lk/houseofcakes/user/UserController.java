package lk.houseofcakes.user;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

import lk.houseofcakes.privilege.PrivilegeController;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

@RestController
@RequestMapping(value = "/user")  //class level mapping
public class UserController {
    
    @Autowired
    private UserDao dao;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    @Autowired
    private PrivilegeController privilegeController;

    // [ /user]
    @GetMapping
    public ModelAndView userUI(){

        //get logged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = dao.getUserByUserName(auth.getName());
        ModelAndView userView = new ModelAndView();
        userView.addObject("title" , "User Management : HOC");
        userView.addObject("loggeduser" , auth.getName());
        userView.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        userView.setViewName("user.html");
        return userView;
    }
    
    // [ /user/findall ]
    @GetMapping(value = "/findall", produces = "application/json")
    public List<User> getAllData(){

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "User");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }

        return dao.findAll(Sort.by(Direction.DESC, "id"));
    }

    //create function for get user by id
    @GetMapping(value = "/byid/{id}", produces = "application/json")
    public User getUserByUserId(@PathVariable("id") Integer id) {

        return dao.getById(id);
    }

    //save user
    @PostMapping
    public String saveUser(@RequestBody User user){

         // authentication and authorization
         Authentication auth = SecurityContextHolder.getContext().getAuthentication();
         HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "User");

         if (!logUserPrivi.get("insert")) {
             return "Add is Not Completed  : You haven't Privilege";

         }

        //duplicate email, username, employee
        User extUserName = dao.getUserByUserName(user.getUsername());
        if (extUserName != null) {
            return "User Save Not Completed : Given User Name already exist...!";
        }

        User extUserEmployee = dao.getUserByEmployee(user.getEmployee_id().getId());
        if (extUserEmployee != null) {
            return "User Save Not Completed : Given Employee already exist...!";
        }


        try {
            //set automatically added date time
            user.setAdded_datetime(LocalDateTime.now());

            //front end eken ewan user object eka thiyanawa me user object eke thiyana
            //password eka illagena a password eka encorder eka haraha encode  karagena set karanawa user tama
            //ita passe eyawa save karanawa
            user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));

            dao.save(user);
            return "OK";
        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }
    }

    //define delete mapping for delete user account [/user]
    @DeleteMapping
    public String deleteUser(@RequestBody User user) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "User");

        if (!logUserPrivi.get("delete")) {
            return "Delete is Not Completed  : You haven't Privilege";

        }

        // need to check given user ext or not
        User extUser = dao.getReferenceById(user.getId());
        if(extUser == null) {
            return "User Delete not completed : Given User not exist...!";
        }

        try {

            user.setStatus(false); //change user status into inactive

            dao.save(user);

            return "OK";
        } catch (Exception e) {
            return "User Delete Not Completed : " + e.getMessage();
        }
    }
    
    //putmapping for update user details
    @PutMapping
    public String updateUser(@RequestBody User user) {
        // check log user authentication and authorization
        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "User");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        User extUser = dao.getReferenceById(user.getId());

            if (extUser == null){
                return "Update not completed : user not available";
            }

        // check duplicate email, username, employee
        User extUsername = dao.getUserByUserName(user.getUsername());
//            System.out.println(extUsername);
            if (extUsername != null && extUsername.getId() != user.getId()) {
                return "Update not Complete : User name already exist...!";
            }

        try {

                user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));


            dao.save(user);
            return "OK";
        } catch (Exception e) {
            return "Update not completed : " + e.getMessage();
        }
    }

}


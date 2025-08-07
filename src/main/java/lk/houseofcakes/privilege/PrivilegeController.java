package lk.houseofcakes.privilege;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

@RestController
@RequestMapping(value = "/privilege")
public class PrivilegeController {

    @Autowired
    private PrivilegeDao dao;

    @Autowired
    private UserDao userDao;

    // get mapping for generate privilege ui
    @GetMapping
    public ModelAndView privilegeUI() {
        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView privilegeView = new ModelAndView();
        privilegeView.addObject("title", "Privilege Management : HOC");
        privilegeView.addObject("loggeduser", auth.getName());
        privilegeView.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        privilegeView.setViewName("privilege.html");
        return privilegeView;
    }

    // get mapping for get privilege find all data
    @GetMapping(value = "/findall", produces = "application/json")
    public List<Privilege> getAllData() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = getPrivilegeByUserModule(auth.getName(), "Privilege");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Direction.DESC, "id"));
    }

    // create post mapping for save privilege record
    @PostMapping
    public String savePrivilege(@RequestBody Privilege privilege) {

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = getPrivilegeByUserModule(auth.getName(), "Privilege");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        // duplicate
        Privilege extPrivilege = dao.getByRoleModule(privilege.getRole_id().getId(),
                privilege.getModule_id().getId());
        if (extPrivilege != null) {
            return "Save Not Completed : Privilege already exist by given role and module";
        }
        try {

            // set auto generated value

            // operation
            dao.save(privilege);

            return "OK";

        } catch (Exception e) {
            return "Save not completed : " + e.getMessage();
        }

    }

    // create Delete mapping for delete privilege record
    @DeleteMapping
    public String deletePrivilege(@RequestBody Privilege privilege) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = getPrivilegeByUserModule(auth.getName(), "Privilege");

        if (!logUserPrivi.get("delete")) {
            return "Delete is Not Completed  : You haven't Privilege";

        }

        // check duplicate
        Privilege extPrivilege = dao.getReferenceById(privilege.getId());
        if (extPrivilege == null) {
            return "Delete Not Completed : Given Privilege record not exist...!";
        }
        try {

            // set auto generated value
            extPrivilege.setSel(false);
            extPrivilege.setInst(false);
            extPrivilege.setUpd(false);
            extPrivilege.setDel(false);
            // operation
            dao.save(extPrivilege);

            return "OK";

        } catch (Exception e) {
            return "Delete not completed : " + e.getMessage();
        }
    }

    // create Put mapping for update privilege record
    @PutMapping
    public String updatePrivilege(@RequestBody Privilege privilege) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = getPrivilegeByUserModule(auth.getName(), "Privilege");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        // check existing
        Privilege extPrivilege = dao.getReferenceById(privilege.getId());
        if (extPrivilege == null) {
            return "Update Not Completed : Given Privilege record not exist...!";
        }
        try {

            // set auto generated value

            // operation
            dao.save(privilege);

            return "OK";

        } catch (Exception e) {
            return "Update not completed : " + e.getMessage();
        }
    }

    ///create get mapping for get privilege by logged user module
    @GetMapping(value = "/bylogedusermodule/{modulename}", produces = "application/json")

    public HashMap<String , Boolean> getPrivilegeByLoggedModule(@PathVariable("modulename") String modulename) {

        //get logged user authentication object using security context holder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return getPrivilegeByUserModule(auth.getName(), modulename);
    }



    //define function for get privilege by logged user module
    public HashMap<String, Boolean> getPrivilegeByUserModule(String username, String modulename){

        HashMap<String, Boolean> userPrivilege = new HashMap<String, Boolean>();

        if (username.equals("Admin")) {
            userPrivilege.put("select", true);
            userPrivilege.put("insert", true);
            userPrivilege.put("update", true);
            userPrivilege.put("delete", true);
        } else {
            String userPrivi = dao.getPrivilegeByUserModule(username, modulename);

            String[] userPriviList = userPrivi.split(",");
            userPrivilege.put("select", userPriviList[0].equals("1"));
            userPrivilege.put("insert", userPriviList[1].equals("1"));
            userPrivilege.put("update", userPriviList[2].equals("1"));
            userPrivilege.put("delete", userPriviList[3].equals("1"));
        }
        return userPrivilege;
    }
}

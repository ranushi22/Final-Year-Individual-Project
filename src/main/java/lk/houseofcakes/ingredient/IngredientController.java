package lk.houseofcakes.ingredient;

import jakarta.transaction.Transactional;
import lk.houseofcakes.delivery.Delivery;
import lk.houseofcakes.privilege.Privilege;
import lk.houseofcakes.privilege.PrivilegeController;
import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@RestController
public class IngredientController {

    @Autowired
    private IngredientDao dao;

    @Autowired
    private IngredientStatusDao ingredientStatusDao;

    @Autowired
    private UserDao userDao;

    @Autowired
    private PrivilegeController privilegeController;

    @RequestMapping(value = "/ingredient")
    public ModelAndView ingredientUI() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewIng = new ModelAndView();
        viewIng.addObject("title", "Ingredient Management : HOC");
        viewIng.addObject("loggeduser", auth.getName());
        viewIng.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewIng.setViewName("ingredient.html");
        return viewIng;
    }

    @GetMapping(value = "/ingredient/findall" , produces = "application/json")
    public List<Ingredient> findAll(){

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Ingredient");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @GetMapping(value = "/ingredient/listbyavailable", produces = "application/json")
    public List<Ingredient> getAvailableIngredientlist() {
        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Ingredient");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getAvailableIngredientlist();
    }

    @GetMapping(value = "/ingredient/byporder/{purchaseid}", produces = "application/json")
    public List<Ingredient> getIngredientlistbyPorder(@PathVariable("purchaseid") Integer purchaseid) {
        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Ingredient");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getIngredientlistbyPorder(purchaseid);
    }

    @GetMapping(value = "/ingredient/listwithouthavesupplier/{supplierid}", produces = "application/json")
    public List<Ingredient> getListWithoutSupplier(@PathVariable("supplierid") Integer supplierid) {
        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Ingredient");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getListWithoutSupplier(supplierid);
    }

    @PostMapping(value = "/ingredient")
    public String save(@RequestBody Ingredient ingredient){

        //auth kiyala authentication type variable ekak hadala, log wechcha user ge authentication object eka, a variable ekata asign karala thiyanwa
        // a object eke thiyana username ekai relevant module ekai aragena privilege gennagena thiyanawa me log wechcha user ta me module eke monawda thiyana privilege
        //tika kiyala balanna.... hashmap ekakata gennagena thiyanwa

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Ingredient");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }


        try {
            //set Auto generated value

            ingredient.setAdded_datetime(LocalDateTime.now());

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            ingredient.setAdded_userid(loggedUser.getId());

            String nextIngredientCode = dao.getNextIngredientCode();
            if (nextIngredientCode.equals("") || nextIngredientCode.equals(null)) {
                ingredient.setCode("00000001");
            }else {
                ingredient.setCode(nextIngredientCode);

            }

            dao.save(ingredient);
            return "OK";


        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }
    }

    //define service mapping for delete request
    @Transactional
    @DeleteMapping(value = "/ingredient")
    public String delete(@RequestBody Ingredient ingredient) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Ingredient");

        if (!logUserPrivi.get("delete")) {
            return "Delete is Not Completed  : You haven't Privilege";

        }

        try {
            //delete
            Ingredient extIng = dao.getReferenceById(ingredient.getId());
            if (extIng == null) {
                return "Delete Not Completed : Delivery not exist...!";
            }
            extIng.setIngredientstatus_id(ingredientStatusDao.getReferenceById(3));
            extIng.setDelete_datetime(LocalDateTime.now());

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            ingredient.setDelete_userid(loggedUser.getId());

            dao.save(extIng);

            return "OK";

        } catch (Exception e) {
            return "Delete Not Completed : " + e.getMessage();
        }
    }

    // define mapping for update customer [/customer]
    @Transactional
    @PutMapping(value = "/ingredient")
    public String update(@RequestBody Ingredient ingredient) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Ingredient");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        //need to check duplicate records
        Ingredient extIng = dao.getReferenceById(ingredient.getId());
        if (extIng == null) {
            return "Update not complete : Ingredient not available...!";
        }
        try {

            ingredient.setUpdate_datetime(LocalDateTime.now());


            //check customer status
            if (ingredient.getIngredientstatus_id().getName().equals("Available") ||
                    ingredient.getIngredientstatus_id().getName().equals("Not-available")) {

            }

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            ingredient.setUpdate_userid(loggedUser.getId());

            dao.save(ingredient);

            return "OK";

        } catch (Exception e) {
            return "Update Not Complete : " + e.getMessage();
        }
    }


}



































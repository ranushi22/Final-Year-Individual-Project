package lk.houseofcakes.cake_item;

import jakarta.transaction.Transactional;
import lk.houseofcakes.customer.Customer;
import lk.houseofcakes.ingredient.Ingredient;
import lk.houseofcakes.privilege.Privilege;
import lk.houseofcakes.privilege.PrivilegeController;
import lk.houseofcakes.purchase_order.PurchaseOrderHasIngredient;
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
public class CakeItemController {

    @Autowired
    private CakeItemDao dao;

    @Autowired
    private UserDao userDao;

    @Autowired
    private CakeItemStatusDao cakeItemStatusDao;

    @Autowired
    private PrivilegeController privilegeController;

    @RequestMapping(value = "/cakeitem")
    public ModelAndView CakeItemUI() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewIng = new ModelAndView();
        viewIng.addObject("title", "Cake Item Management : HOC");
        viewIng.addObject("loggeduser", auth.getName());
        viewIng.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewIng.setViewName("cake_item.html");
        return viewIng;
    }

    @GetMapping(value = "/cakeitem/findall", produces = "application/json")
    public List<CakeItem> findAll() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Cake Item");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @GetMapping(value = "/cakeitem/listbyavailable", produces = "application/json")
    public List<CakeItem> getAvailableCakelist() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Cake Item");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getAvailableCakeList();
    }

    @PostMapping(value = "/cakeitem")
    public String save(@RequestBody CakeItem cakeitem) {

        // authentication and authorization

        //auth kiyala authentication type variable ekak hadala, log wechcha user ge authentication object eka, a variable ekata asign karala thiyanwa
        // a object eke thiyana username ekai relevant module ekai aragena privilege gennagena thiyanawa me log wechcha user ta me module eke monawda thiyana privilege
        //tika kiyala balanna.... hashmap ekakata gennagena thiyanwa

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Cake Item");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        try {
            //check unique value


            //added date time
            cakeitem.setAdded_datetime(LocalDateTime.now()); // set current date time

            // customer code auto generated
            String nextCode = dao.getNextCode();
            if (nextCode.equals("") || nextCode.equals(null)) {
                cakeitem.setCode("00000001");
            } else {
                cakeitem.setCode(nextCode);
            }

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            cakeitem.setAdded_userid(loggedUser.getId());

            for (CakeItemHasIngredient cihi : cakeitem.getCakeItemHasIngredientList()) {
                cihi.setCake_item_id(cakeitem);
            }

            //operator
            dao.save(cakeitem);

            //set dependancies

            return nextCode;

        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }

    }

    //define service mapping for delete request
    @Transactional
    @DeleteMapping(value = "/cakeitem")
    public String delete(@RequestBody CakeItem cakeitem) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Cake Item");

        if (!logUserPrivi.get("delete")) {
            return "Delete is Not Completed  : You haven't Privilege";

        }

        try {
            //delete
            CakeItem extCake = dao.getReferenceById(cakeitem.getId());
            if (extCake == null) {
                return "Delete Not Completed : Cake Item not exist...!";
            }
            extCake.setCakeitemstatus_id(cakeItemStatusDao.getReferenceById(3));
            extCake.setDelete_datetime(LocalDateTime.now());

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            cakeitem.setDelete_userid(loggedUser.getId());

            for (CakeItemHasIngredient cihi : extCake.getCakeItemHasIngredientList()) {
                cihi.setCake_item_id(extCake);
            }

            dao.save(extCake);

            return "OK";

        } catch (Exception e) {
            return "Delete Not Completed : " + e.getMessage();
        }
    }

    // define mapping for update customer [/customer]
    @Transactional
    @PutMapping(value = "/cakeitem")
    public String update(@RequestBody CakeItem cakeitem) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Cake Item");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        //need to check duplicate records
        CakeItem extCake = dao.getReferenceById(cakeitem.getId());
        if (extCake == null) {
            return "Update not complete : Cake Item not available...!";
        }

        try {

            cakeitem.setUpdate_datetime(LocalDateTime.now());


            //check customer status
            if (cakeitem.getCakeitemstatus_id().getName().equals("Available") ||
                    cakeitem.getCakeitemstatus_id().getName().equals("Not-available")) {

            }

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            cakeitem.setUpdate_userid(loggedUser.getId());

            for (CakeItemHasIngredient cihi : cakeitem.getCakeItemHasIngredientList()) {
                cihi.setCake_item_id(cakeitem);
            }

            dao.save(cakeitem);

            return "OK";

        } catch (Exception e) {
            return "Update Not Complete : " + e.getMessage();
        }
    }
}

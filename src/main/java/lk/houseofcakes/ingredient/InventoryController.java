package lk.houseofcakes.ingredient;


import lk.houseofcakes.privilege.PrivilegeController;
import lk.houseofcakes.purchase_order.PurchaseOrder;
import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@RestController
public class InventoryController {

    @Autowired
    private InventoryDao dao;

    @Autowired
    private UserDao userDao;

    @Autowired
    private PrivilegeController privilegeController;

    @RequestMapping(value = "/inventory")
    public ModelAndView ingredientUI() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewIng = new ModelAndView();
        viewIng.addObject("title", "Inventory : HOC");
        viewIng.addObject("loggeduser", auth.getName());
        viewIng.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewIng.setViewName("inventory.html");
        return viewIng;
    }
    //create get mapping for get purchase oder all data
    @GetMapping(value = "/inventory/findall", produces = "application/json")
    public List<Inventory> findAll() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Purchase Order");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @GetMapping(value = "/inventory/listbyingredient/{ingredientid}", produces = "application/json")
    public Inventory getAvailableIngredientlist(@PathVariable("ingredientid")int ingredientid) {

        return dao.getByIngredient(ingredientid);
    }

}

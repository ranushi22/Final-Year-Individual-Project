package lk.houseofcakes.production;

import jakarta.transaction.Transactional;
import lk.houseofcakes.cake_item.CakeItemHasIngredient;
import lk.houseofcakes.customer_order.CustomerOrder;
import lk.houseofcakes.customer_order.CustomerOrderDao;
import lk.houseofcakes.customer_order.CustomerOrderHasCakeItem;
import lk.houseofcakes.customer_order.CustomerOrderStatusDao;
import lk.houseofcakes.ingredient.Inventory;
import lk.houseofcakes.ingredient.InventoryDao;
import lk.houseofcakes.privilege.PrivilegeController;
import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@RestController
public class ProductionController {

    @Autowired
    private UserDao userDao;

    @Autowired
    private ProductionDao dao;

    @Autowired
    private ProductionStatusDao productionStatusDao;

    @Autowired
    private PrivilegeController privilegeController;

    @Autowired
    private InventoryDao daoInvetory;

    @Autowired
    private CustomerOrderDao customerOrderDao;

    @Autowired
    private CustomerOrderStatusDao customerOrderStatusDao;

    @RequestMapping(value = "/production")
    public ModelAndView productionUI() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewPro = new ModelAndView();
        viewPro.addObject("title", "Production Order Management : HOC");
        viewPro.addObject("loggeduser", auth.getName());
        viewPro.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewPro.setViewName("production.html");
        return viewPro;
    }
    @RequestMapping(value = "/productiontable")
    public ModelAndView productionTableUI() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewPro = new ModelAndView();
        viewPro.addObject("title", "Production Management : HOC");
        viewPro.addObject("loggeduser", auth.getName());
        viewPro.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewPro.setViewName("productiontable.html");
        return viewPro;
    }

    @GetMapping(value = "/production/findall" , produces = "application/json")
    public List<Production> findAll(){

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Production");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }


    @PostMapping(value = "/production")
    public String save(@RequestBody Production production){

        //auth kiyala authentication type variable ekak hadala, log wechcha user ge authentication object eka, a variable ekata asign karala thiyanwa
        // a object eke thiyana username ekai relevant module ekai aragena privilege gennagena thiyanawa me log wechcha user ta me module eke monawda thiyana privilege
        //tika kiyala balanna.... hashmap ekakata gennagena thiyanwa

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Production");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }


        try {
            //set Auto generated value

            production.setProduction_date(LocalDate.now());

            // user id
            //User loggedUser = userDao.getUserByUserName(auth.getName());
            //ingredient.setAdded_userid(loggedUser.getId());

            String nextProductionCode = dao.getNextCode();
            if (nextProductionCode == null || nextProductionCode.equals("") || nextProductionCode.equals(null)) {
                production.setCode("00000001");
            }else {
                production.setCode(nextProductionCode);

            }


            for (ProductionHasIngredient phi : production.getProductionHasIngredientList()) {
                phi.setProduction_id(production);
            }

            dao.save(production);


            if (production.getProductionstatus_id().getId() == 1){
                for (ProductionHasIngredient phi : production.getProductionHasIngredientList()) {
                    Inventory inventoryByIngredient = daoInvetory.getByIngredient(phi.getIngredient_id().getId());
                    inventoryByIngredient.setAvailable_quantity(inventoryByIngredient.getAvailable_quantity().subtract(phi.getRequired_qty()));
                    daoInvetory.save(inventoryByIngredient);
                }
                //

            }

            if (production.getProductionstatus_id().getName().equals("Processing")) {
                CustomerOrder customerOrder = customerOrderDao.getReferenceById(production.getCustomer_order_id().getId());
                customerOrder.setCustomerorderstatus_id(customerOrderStatusDao.getReferenceById(8));
                for (CustomerOrderHasCakeItem cohc:customerOrder.getCustomerOrderHasCakeItemList()){
                    cohc.setCustomer_order_id(customerOrder);
                }
                customerOrderDao.save(customerOrder);
            }

            return "OK";


        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }
    }

    //define service mapping for delete request
//    @Transactional
//    @DeleteMapping(value = "/production")
//    public String delete(@RequestBody Production production) {
//
//        //authentication and authorization
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Production");
//
//        if (!logUserPrivi.get("delete")) {
//            return "Delete is Not Completed  : You haven't Privilege";
//
//        }
//
//        try {
//            //delete
//            Production extPr = dao.getReferenceById(production.getId());
//            if (extPr == null) {
//                return "Delete not Completed : Purchase Order not exist...!";
//            }
//            extPr.setProduction_status_id(productionStatusDao.getReferenceById(4));
//            //extPr.setDelete_datetime(LocalDateTime.now());
//
//            // user id
//            //User loggedUser = userDao.getUserByUserName(auth.getName());
//            //production.setDelete_userid(loggedUser.getId());
//
//            dao.save(extPr);
//
//            return "OK";
//
//        } catch (Exception e) {
//            return "Delete Not Completed : " + e.getMessage();
//        }
//    }

    // define mapping for update customer [/customer]
    @Transactional
    @PutMapping(value = "/production")
    public String update(@RequestBody Production production) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Production");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        //need to check duplicate records
        Production extPr = dao.getReferenceById(production.getId());
        if (extPr == null) {
            return "Update not complete : Production not available...!";
        }
        try {

            //production.setUpdate_datetime(LocalDateTime.now());
            //dao.save(production);

            //check status
            if (production.getProductionstatus_id().getName().equals("Processing") ||
                    production.getProductionstatus_id().getName().equals("Ongoing") ||
                    production.getProductionstatus_id().getName().equals("Prepared")) {

            }

            // user id
            //User loggedUser = userDao.getUserByUserName(auth.getName());
            //purchaseOrder.setUpdate_userid(loggedUser.getId());

            for (ProductionHasIngredient phi : production.getProductionHasIngredientList()) {
                phi.setProduction_id(production);
            }

            dao.save(production);

            /// need to change customer order status
            if (production.getProductionstatus_id().getName().equals("Prepared")) {
                CustomerOrder customerOrder = customerOrderDao.getReferenceById(production.getCustomer_order_id().getId());
                customerOrder.setCustomerorderstatus_id(customerOrderStatusDao.getReferenceById(7));
                for (CustomerOrderHasCakeItem cohc:customerOrder.getCustomerOrderHasCakeItemList()){
                    cohc.setCustomer_order_id(customerOrder);
                }
                customerOrderDao.save(customerOrder);
            }


            return "OK";

        } catch (Exception e) {
            return "Update Not Complete : " + e.getMessage();
        }
    }
}

package lk.houseofcakes.ingredient_receivenote;

import jakarta.transaction.Transactional;
import lk.houseofcakes.customer_order.CustomerOrder;
import lk.houseofcakes.customer_order.CustomerOrderHasCakeItem;
import lk.houseofcakes.delivery.Delivery;
import lk.houseofcakes.ingredient.Ingredient;
import lk.houseofcakes.ingredient.Inventory;
import lk.houseofcakes.ingredient.InventoryDao;
import lk.houseofcakes.privilege.Privilege;
import lk.houseofcakes.privilege.PrivilegeController;
import lk.houseofcakes.purchase_order.PurchaseOrder;
import lk.houseofcakes.purchase_order.PurchaseOrderDao;
import lk.houseofcakes.purchase_order.PurchaseOrderHasIngredient;
import lk.houseofcakes.purchase_order.PurchaseStatusDao;
import lk.houseofcakes.supplier.Supplier;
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
public class IngredientReceiveNoteController {

    @Autowired
    private IngredientReceiveNoteDao dao;

    @Autowired
    private IngredientReceiveNoteStatusDao ingredientrnstatusdao;

    @Autowired
    private InventoryDao inventoryDao;

    @Autowired
    private UserDao userDao;

    @Autowired
    private PrivilegeController privilegeController;

    @Autowired
    private PurchaseOrderDao purchaseOrderDao;

    @Autowired
    private PurchaseStatusDao purchaseStatusDao;

    @RequestMapping(value = "/ingredientrn")
    public ModelAndView ingredientrnUI() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewIRN = new ModelAndView();
        viewIRN.addObject("title", "IRN Management : HOC");
        viewIRN.addObject("loggeduser", auth.getName());
        viewIRN.addObject("loggeduserrole", loggeduser.getRoles().iterator().next().getName());
        viewIRN.setViewName("ingredientrn.html");
        return viewIRN;
    }

    //create get mapping for get irc all data
    @GetMapping(value = "/ingredinetrn/findall", produces = "application/json")
    public List<IngredientReceiveNote> findAll() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "IRN");
        if (!logUserPrivi.get("select")) {
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @GetMapping(value= "/irn/listwithoutpayment", produces = "application/json")
    public List<IngredientReceiveNote> getIRNlistWithoutSpayment(){
        return dao.getIRNlistWithoutSpayment();
    }

    @PostMapping(value = "/ingredientrn")
    public String save(@RequestBody IngredientReceiveNote ingredientrn) {
        //Authentication and Authorization

        //auth kiyala authentication type variable ekak hadala, log wechcha user ge authentication object eka, a variable ekata asign karala thiyanwa
        // a object eke thiyana username ekai relevant module ekai aragena privilege gennagena thiyanawa me log wechcha user ta me module eke monawda thiyana privilege
        //tika kiyala balanna.... hashmap ekakata gennagena thiyanwa

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "IRN");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";
        }


        try {
            //set Auto generated value

            ingredientrn.setAdded_datetime(LocalDateTime.now());

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            ingredientrn.setAdded_userid(loggedUser.getId());

            String nextProductionCode = dao.getNextCode();
            if (nextProductionCode == null || nextProductionCode.equals("") || nextProductionCode.equals(null)) {
                ingredientrn.setCode("00000001");
            } else {
                ingredientrn.setCode(nextProductionCode);

            }


            for (IngredientReceiveNoteHasIngredient irnhi : ingredientrn.getIngredientReceiveNoteHasIngredientList()) {
                irnhi.setIngredient_receive_note_id(ingredientrn);

            }


            IngredientReceiveNote nextIrn = dao.save(ingredientrn);

            //need to update stock
            for (IngredientReceiveNoteHasIngredient irningredient : nextIrn.getIngredientReceiveNoteHasIngredientList()) {
                Ingredient ingredient = irningredient.getIngredient_id();
                Inventory extInventory = inventoryDao.getByIngredient(ingredient.getId());
                if (extInventory != null) {
                    extInventory.setAvailable_quantity(extInventory.getAvailable_quantity().add(irningredient.getQuantity()));
                    extInventory.setTotal_quantity(extInventory.getTotal_quantity().add(irningredient.getQuantity()));
                    // extInventory.setIsActive(true);
                    inventoryDao.save(extInventory);
                } else {
                    Inventory newInventory = new Inventory();
                    newInventory.setIngredient_id(ingredient);
                    newInventory.setAvailable_quantity(irningredient.getQuantity());
                    newInventory.setTotal_quantity(irningredient.getQuantity());
                    //  newInventory.setIsActive(true);
                    inventoryDao.save(newInventory);
                }

            }

            /// need to change porder status
            if (ingredientrn.getPurchase_order_id() != null){
                if (ingredientrn.getIngredientreceivenote_status_id().getName().equals("Received")) {
                    PurchaseOrder purchaseOrder = purchaseOrderDao.getReferenceById(ingredientrn.getPurchase_order_id().getId());
                    purchaseOrder.setPurchasestatus_id(purchaseStatusDao.getReferenceById(2));
                for (PurchaseOrderHasIngredient pohi:purchaseOrder.getPurchaseOrderHasIngredientList()){
                    pohi.setPurchase_id(purchaseOrder);
                }
                    purchaseOrderDao.save(purchaseOrder);
                }
            }


            return "OK";


        } catch (Exception e) {
            return "IRN Save Not Completed : " + e.getMessage();
        }
    }
}


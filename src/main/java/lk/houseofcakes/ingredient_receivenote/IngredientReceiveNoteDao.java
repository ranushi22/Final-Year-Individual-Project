package lk.houseofcakes.ingredient_receivenote;

import lk.houseofcakes.customer_order.CustomerOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface IngredientReceiveNoteDao extends JpaRepository<IngredientReceiveNote , Integer>{


    //define query for get next code
    @Query(value = "SELECT lpad(max(irn.code) +1, 8, 0) as code FROM houseofcakes.ingredient_receive_note as irn;", nativeQuery = true)
    public String getNextCode();

    @Query(value = "SELECT irn FROM IngredientReceiveNote irn WHERE irn.id not in (SELECT sp.ingredient_receive_note_id.id FROM SupplierPayment sp)")
    public List<IngredientReceiveNote> getIRNlistWithoutSpayment();
}

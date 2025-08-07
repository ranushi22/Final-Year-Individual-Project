package lk.houseofcakes.ingredient;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;

public interface InventoryDao extends JpaRepository<Inventory, Integer> {

//   @Query(value = "select inv from Inventory inv where inv.ingredient_id.id=?1 and inv.exp_date=?2")
//   Inventory getByIngredientExp(Integer id, LocalDate expDate);


   @Query(value = "select inv from Inventory inv where inv.ingredient_id.id=?1")
   Inventory getByIngredient(Integer id);
}

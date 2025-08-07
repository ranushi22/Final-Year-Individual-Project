package lk.houseofcakes.ingredient;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface IngredientDao extends JpaRepository<Ingredient, Integer> {

    //Define query for get ingredient with selected column
    @Query(value = "select new Ingredient (i.id, i.code, i.name, i.unit_price, i.ingredientstatus_id, i.added_userid, i.delete_userid) from Ingredient i order by i.id desc")
    public List<Ingredient> findAll();

    //Define query for get ingredient with selected column status avilable
    @Query(value = "select new Ingredient (i.id, i.code, i.name, i.unit_price) from Ingredient i where i.ingredientstatus_id.id=1")
    public List<Ingredient> getAvailableIngredientlist();

    //get next item code
    //@Query(value = "select concat('I', lpad(substring(max(i.code), 2)+1, 5, '0' )) from houseofcakes.ingredient as i; " , nativeQuery = true)
    //public String getNextIngredientCode();

    @Query(value = "SELECT lpad(max(i.code) +1, 8, 0) as code FROM houseofcakes.ingredient as i;", nativeQuery = true)
    public String getNextIngredientCode();

    //select list without supplier
    @Query (value = "select new Ingredient(i.id, i.code, i.name, i.unit_price) from Ingredient i where i.ingredientstatus_id.id=1 and i.id not in(select shi.ingredient_id.id from SupplierHasIngredient shi where shi.supplier_id.id=?1)")
    List<Ingredient> getListWithoutSupplier(Integer supplierid);

    @Query (value = "SELECT * FROM houseofcakes.ingredient as i where i.id in (SELECT pohi.ingredient_id FROM purchase_order_has_ingredient as pohi where pohi.purchase_id=?1);", nativeQuery = true)
    List <Ingredient> getIngredientlistbyPorder(Integer purchaseid);
}

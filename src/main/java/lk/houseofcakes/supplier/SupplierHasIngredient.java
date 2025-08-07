package lk.houseofcakes.supplier;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.ingredient.Ingredient;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "supplier_has_ingredient")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class SupplierHasIngredient {

    @Id
    @ManyToOne//(optional = false)  //required
    @JoinColumn(name = "supplier_id", referencedColumnName = "id")
    private Supplier supplier_id;

    @Id
    @ManyToOne
    @JoinColumn(name = "ingredient_id", referencedColumnName = "id")
    private Ingredient ingredient_id;
}

package lk.houseofcakes.production;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.customer_order.CustomerOrder;
import lk.houseofcakes.purchase_order.PurchaseOrderHasIngredient;
import lk.houseofcakes.supplier.Supplier;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.time.LocalDate;
import java.util.Date;
import java.util.List;

@Entity
@Table(name = "production")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class Production {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "code", unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "production_date")
    @NotNull
    private LocalDate production_date;

    @ManyToOne  // relationship format
    @JoinColumn(name = "customer_order_id", referencedColumnName = "id")  // join column condition
    private CustomerOrder customer_order_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "productionstatus_id", referencedColumnName = "id")  // join column condition
    private ProductionStatus productionstatus_id;

    @OneToMany(mappedBy = "production_id" , cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProductionHasIngredient> productionHasIngredientList;
}

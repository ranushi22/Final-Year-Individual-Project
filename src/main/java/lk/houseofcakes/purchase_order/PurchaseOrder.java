package lk.houseofcakes.purchase_order;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.cake_item.CakeItemStatus;
import lk.houseofcakes.supplier.Supplier;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "purchase_order")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class PurchaseOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "code", unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "total_amount")
    @NotNull
    private BigDecimal total_amount;

    @Column(name = "require_date")
    @NotNull
    private LocalDate require_date;

    @Column(name = "note")
    private String note;

    @Column(name = "added_datetime")
    private LocalDateTime added_datetime;

    @Column(name = "update_datetime")
    private LocalDateTime update_datetime;

    @Column(name = "delete_datetime")
    private LocalDateTime delete_datetime;

    @Column(name = "added_userid", unique = true)  //for map with column
    private Integer added_userid;

    @Column(name = "update_userid", unique = true)  //for map with column
    private Integer update_userid;

    @Column(name = "delete_userid", unique = true)  //for map with column
    private Integer delete_userid;

    @ManyToOne  // relationship format
    @JoinColumn(name = "supplier_id", referencedColumnName = "id")  // join column condition
    private Supplier supplier_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "purchasestatus_id", referencedColumnName = "id")  // join column condition
    private PurchaseStatus purchasestatus_id;

    @OneToMany(mappedBy = "purchase_id" , cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PurchaseOrderHasIngredient> purchaseOrderHasIngredientList;

}

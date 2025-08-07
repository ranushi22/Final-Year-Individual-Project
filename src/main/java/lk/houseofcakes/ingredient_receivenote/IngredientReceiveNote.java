package lk.houseofcakes.ingredient_receivenote;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.executable.ValidateOnExecution;
import lk.houseofcakes.purchase_order.PurchaseOrder;
import lk.houseofcakes.purchase_order.PurchaseOrderHasIngredient;
import lk.houseofcakes.supplier.Supplier;
import lk.houseofcakes.supplier.SupplierStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.List;

@Entity
@Table(name = "ingredient_receive_note")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class IngredientReceiveNote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "code" , unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "supplier_bill_no")
    private Integer supplier_bill_no;

    @Column(name = "receive_date")
    @NotNull
    private LocalDate receive_date;

    @Column(name = "total_amount")
    @NotNull
    private BigDecimal total_amount;

    @Column(name = "discount")
    private BigDecimal discount;

    @Column(name = "net_amount")
    @NotNull
    private BigDecimal net_amount;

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
    @JoinColumn(name = "ingredientreceivenote_status_id", referencedColumnName = "id")  // join column condition
    private IngredientReceiveNoteStatus ingredientreceivenote_status_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "supplier_id", referencedColumnName = "id")  // join column condition
    private Supplier supplier_id;

    @ManyToOne(optional = true)  // relationship format
    @JoinColumn(name = "purchase_order_id", referencedColumnName = "id")  // join column condition
    private PurchaseOrder purchase_order_id;

    @OneToMany(mappedBy = "ingredient_receive_note_id" , cascade = CascadeType.ALL, orphanRemoval = true)
    private List<IngredientReceiveNoteHasIngredient> ingredientReceiveNoteHasIngredientList;

//    public IngredientReceiveNote(Integer id, String code, Supplier supplier_id){
//        this.id = id;
//        this.code = code;
//        this.supplier_id = supplier_id;
//    }
}

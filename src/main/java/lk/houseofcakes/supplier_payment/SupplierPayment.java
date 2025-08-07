package lk.houseofcakes.supplier_payment;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.ingredient_receivenote.IngredientReceiveNote;
import lk.houseofcakes.supplier.Supplier;
import lk.houseofcakes.supplier.SupplierStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "supplier_payment")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class SupplierPayment {

    @Id // for PK
    @GeneratedValue(strategy = GenerationType.IDENTITY) //AI
    @Column(name = "id", unique = true) //for map with column
    private Integer id;

    @Column(name = "code", unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "net_amount")
    @NotNull
    private BigDecimal net_amount;

    @Column(name = "paid_amount")
    @NotNull
    private BigDecimal paid_amount;

    @Column(name = "paid_method")
    @NotNull
    private String paid_method;

    @Column(name = "balance_amount")
    @NotNull
    private BigDecimal balance_amount;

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

//    @ManyToOne  // relationship format
//    @JoinColumn(name = "supplier_id", referencedColumnName = "id")  // join column condition
//    private Supplier supplier_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "supplierpayment_status_id", referencedColumnName = "id")  // join column condition
    private SupplierPaymentStatus supplierpayment_status_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "ingredient_receive_note_id", referencedColumnName = "id")  // join column condition
    private IngredientReceiveNote ingredient_receive_note_id;

}

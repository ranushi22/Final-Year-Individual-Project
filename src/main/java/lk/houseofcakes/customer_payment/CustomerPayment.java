package lk.houseofcakes.customer_payment;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.customer_order.CustomerOrder;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "customer_payment")
@NoArgsConstructor
@AllArgsConstructor
public class CustomerPayment {

    @Id // for PK
    @GeneratedValue(strategy = GenerationType.IDENTITY) //AI
    @Column(name = "id" , unique = true)  //for map with column
    private Integer id;

    @Column(name = "code" , unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "total_amount")
    @NotNull
    private BigDecimal total_amount;

    @Column(name = "paid_method")
    @NotNull
    private String paid_method;

    @Column(name = "paid_amount")
    @NotNull
    private BigDecimal paid_amount;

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

    @ManyToOne  // relationship format
    @JoinColumn(name = "customer_order_id", referencedColumnName = "id")  // join column condition
    private CustomerOrder customer_order_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "customerpayment_status_id", referencedColumnName = "id")  // join column condition
    private CpaymentStatus customerpayment_status_id;

}

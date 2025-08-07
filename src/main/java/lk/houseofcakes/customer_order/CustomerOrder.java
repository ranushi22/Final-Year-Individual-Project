package lk.houseofcakes.customer_order;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.customer.Customer;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "customer_order")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class CustomerOrder {

    @Id // for PK
    @GeneratedValue(strategy = GenerationType.IDENTITY) //AI
    @Column(name = "id" , unique = true)  //for map with column
    private Integer id;

    @Column(name = "code" , unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "required_date")
    @NotNull
    private LocalDate required_date;

    @Column(name = "total_amount")
    @NotNull
    private BigDecimal total_amount;

    @Column(name = "balance_amount")
    private BigDecimal balance_amount;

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
    @JoinColumn(name = "customer_id", referencedColumnName = "id")  // join column condition
    private Customer customer_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "customerorderstatus_id", referencedColumnName = "id")  // join column condition
    private CustomerOrderStatus customerorderstatus_id;

    @Column(name = "delivery_required")
    private Boolean delivery_required;

    @OneToMany(mappedBy = "customer_order_id", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CustomerOrderHasCakeItem> customerOrderHasCakeItemList;

    public CustomerOrder(Integer id, String code, BigDecimal total_amount) {
        this.id = id;
        this.code = code;
        this.total_amount = total_amount;
    }

    public CustomerOrder(Long id) {
        this.id = Integer.parseInt(id.toString());
    }

    public CustomerOrder(Integer id, String code, Customer customer_id) {
        this.id = id;
        this.code = code;
        this.customer_id = customer_id;
    }
}

package lk.houseofcakes.customer_order;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.cake_item.CakeItem;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Data
@Table(name = "customer_order_has_cake_item")
@NoArgsConstructor
@AllArgsConstructor
public class CustomerOrderHasCakeItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "price")
    @NotNull
    private BigDecimal price;

    @Column(name = "quantity")
    @NotNull
    private BigDecimal quantity;

    @Column(name = "line_price")
    @NotNull
    private BigDecimal line_price;

    @Column(name = "note")
    private String note;

    @ManyToOne  // relationship format
    @JoinColumn(name = "customer_order_id", referencedColumnName = "id")  // join column condition
    @JsonIgnore                       //recursion ekak generate wena nisa corder block karanawa
    private CustomerOrder customer_order_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "cake_item_id", referencedColumnName = "id")  // join column condition
    private CakeItem cake_item_id;

}

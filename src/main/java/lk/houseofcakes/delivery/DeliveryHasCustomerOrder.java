package lk.houseofcakes.delivery;

import jakarta.persistence.*;
import lk.houseofcakes.customer_order.CustomerOrder;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "delivery_has_customer_order")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class DeliveryHasCustomerOrder {

    @Id
    @ManyToOne
    @JoinColumn(name = "delivery_id", referencedColumnName = "id")
    private Delivery delivery_id;

    @Id
    @ManyToOne
    @JoinColumn(name = "customer_order_id", referencedColumnName = "id")
    private CustomerOrder customer_order_id;
}

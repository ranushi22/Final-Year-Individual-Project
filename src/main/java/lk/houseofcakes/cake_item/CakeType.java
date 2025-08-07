package lk.houseofcakes.cake_item;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "cake_type")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class CakeType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "name")
    @NotNull
    private String name;

    @Column(name = "profit_rate")
    @NotNull
    private BigDecimal profit_rate;

    @Column(name = "production_cost")
    @NotNull
    private BigDecimal production_cost;

}

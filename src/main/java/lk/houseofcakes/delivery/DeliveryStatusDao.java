package lk.houseofcakes.delivery;

import org.springframework.data.jpa.repository.JpaRepository;

public interface DeliveryStatusDao extends JpaRepository<DeliveryStatus, Integer> {
}

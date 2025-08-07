package lk.houseofcakes.production;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductionStatusDao extends JpaRepository<ProductionStatus, Integer> {
}

package lk.houseofcakes.purchase_order;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PurchaseStatusDao extends JpaRepository<PurchaseStatus , Integer> {
}

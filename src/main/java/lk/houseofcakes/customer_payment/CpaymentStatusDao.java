package lk.houseofcakes.customer_payment;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CpaymentStatusDao extends JpaRepository<CpaymentStatus, Integer> {
}

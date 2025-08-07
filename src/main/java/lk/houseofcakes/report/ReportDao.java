package lk.houseofcakes.report;

import lk.houseofcakes.employee.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ReportDao extends JpaRepository<Employee, Integer> {

    @Query(value = "select e from Employee e where e.employeestatus_id.id=1")
    List<Employee> workingEmployeeList();

    @Query(value = "select e from Employee e where e.employeestatus_id.id=?1 and e.designation_id.id=?2")
    List<Employee> employeeListBystatusDesignation(int status, int designation);

    @Query(value = "SELECT i.name , sum(poing.quantity) FROM houseofcakes.purchase_order as po, " +
            "houseofcakes.purchase_order_has_ingredient as poing , houseofcakes.ingredient as i where po.id=poing.purchase_id " +
            "and poing.ingredient_id=i.id and po.added_datetime between ?1 and ?2 group by i.id;", nativeQuery = true)
    String[][] getPOrderIngByGivenDateRange(String sd, String ed);

    //given date range monthly
//    @Query(value = "SELECT monthname(irn.added_datetime), sum(irn.total_amount) FROM houseofcakes.ingredient_receive_note as irn\n" +
//            "where date(irn.added_datetime) between current_date() - interval 6 month and current_date() group by \n" +
//            "monthname(irn.added_datetime);", nativeQuery = true)
//            String[][] getPaymentByPriviousSixmonth();

    //given date range monthly
    @Query(value = "SELECT monthname(spay.added_datetime), sum(spay.net_amount) FROM houseofcakes.supplier_payment as spay\n" +
            "where date(spay.added_datetime) between ?1 and ?2 group by \n" +
            "monthname(spay.added_datetime);", nativeQuery = true)
    String[][] getPaymentBySdEdmonthly(String startdate, String enddate);

    //given date range weekly
    @Query(value = "SELECT week(spay.added_datetime), sum(spay.net_amount) FROM houseofcakes.supplier_payment as spay\n" +
            "where date(spay.added_datetime) between ?1 and ?2 group by \n" +
            "week(spay.added_datetime);", nativeQuery = true)
    String[][] getPaymentBySdEdweekly(String startdate, String enddate);

    //given date range yearly
    @Query(value = "SELECT year(spay.added_datetime), sum(spay.net_amount) FROM houseofcakes.supplier_payment as spay\n" +
            " group by \n" +
            "year(spay.added_datetime);", nativeQuery = true)
    String[][] getPaymentSdEdYear();

    //given date range monthly
    @Query(value = "SELECT monthname(cpay.added_datetime), sum(cpay.total_amount) FROM houseofcakes.customer_payment as cpay\n" +
            "where date(cpay.added_datetime) between ?1 and ?2 group by \n" +
            "monthname(cpay.added_datetime);", nativeQuery = true)
    String[][] getIncomeBySdEdmonthly(String startdate, String enddate);

    //given date range weekly
    @Query(value = "SELECT week(cpay.added_datetime), sum(cpay.total_amount) FROM houseofcakes.customer_payment as cpay\n" +
            "where date(cpay.added_datetime) between ?1 and ?2 group by \n" +
            "week(cpay.added_datetime);", nativeQuery = true)
    String[][] getIncomeBySdEdweekly(String startdate, String enddate);

    //given date range yearly
    @Query(value = "SELECT year(cpay.added_datetime), sum(cpay.total_amount) FROM houseofcakes.customer_payment as cpay\n" +
            " group by \n" +
            "year(cpay.added_datetime);", nativeQuery = true)
    String[][] getIncomeSdEdYear();
}

package lk.houseofcakes.report;

import lk.houseofcakes.employee.Employee;
import lk.houseofcakes.ingredient_receivenote.IngredientReceiveNote;
import lk.houseofcakes.privilege.PrivilegeController;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@RestController
public class ReportDataController {

    @Autowired
    private ReportDao reportDao;

    @Autowired
    private PrivilegeController privilegeController;

    // [/reportdataworkingemployee]
    @GetMapping(value = "/reportdataworkingemployee", produces = "application/json")
    public List<Employee> getWorkingEmployeeList() {
        return reportDao.workingEmployeeList();
    }

    // [/reportdataemployee?status=1&designation=1]
    @GetMapping(value = "/reportdataemployee", params = {"status", "designation"}, produces = "application/json")
    public List<Employee> getWorkingListByStatusDesignation(@RequestParam("status") int status, @RequestParam("designation") int designation) {
        return reportDao.employeeListBystatusDesignation(status, designation);
    }

    // [/reportdatapordering?startdate=1&enddate=1]
    @GetMapping(value = "/reportdatapordering", params = {"startdate", "enddate"}, produces = "application/json")
    public List<ReportPorderIngCount> getPOrderIngByGivenDateRange(@RequestParam("startdate") String startdate, @RequestParam("enddate") String enddate) {
        String[][] queryDataList = reportDao.getPOrderIngByGivenDateRange(startdate, enddate);
        List<ReportPorderIngCount> reportPorderIngCountList = new ArrayList<>();

        for (String[] queryData : queryDataList) {
            ReportPorderIngCount reportPorderIngCount = new ReportPorderIngCount();
            reportPorderIngCount.setName(queryData[0]);
            reportPorderIngCount.setQuantity(queryData[1]);

            reportPorderIngCountList.add(reportPorderIngCount);
        }
        return reportPorderIngCountList;
    }

    // [/reportpayment/bysdedtype?startdate=1&enddate=1&type=]
    @GetMapping(value = "/reportpayment/bysdedtype", params = {"startdate", "enddate", "type"}, produces = "application/json")
    public String[][] getPaymentReportDate(@RequestParam("startdate") String startdate, @RequestParam("enddate") String enddate,
                                           @RequestParam("type") String type) {
        if (type.equals("Weekly")) {
            return reportDao.getPaymentBySdEdweekly(startdate, enddate);
        }
        if (type.equals("Monthly")) {
            return reportDao.getPaymentBySdEdmonthly(startdate, enddate);
        }
        if (type.equals("Yearly")) {
            return reportDao.getPaymentSdEdYear();
        }
        return null;
    }

    // [/reportpayment/bysdedtype?startdate=1&enddate=1&type=]
    @GetMapping(value = "/reportincome/bysdedtype", params = {"startdate", "enddate", "type"}, produces = "application/json")
    public String[][] getIncomeReportDate(@RequestParam("startdate") String startdate, @RequestParam("enddate") String enddate,
                                           @RequestParam("type") String type) {
        if (type.equals("Weekly")) {
            return reportDao.getIncomeBySdEdweekly(startdate, enddate);
        }
        if (type.equals("Monthly")) {
            return reportDao.getIncomeBySdEdmonthly(startdate, enddate);
        }
        if (type.equals("Yearly")) {
            return reportDao.getIncomeSdEdYear();
        }
        return null;
    }


//    // request mapping for
//    @GetMapping(value = "/reportpayment/bysixmonth", produces = "application/json")
//    public String[][] getPaymentReportDateSixMonth() {
//
//
//        return reportDao.getPaymentByPriviousSixmonth();
//    }

}
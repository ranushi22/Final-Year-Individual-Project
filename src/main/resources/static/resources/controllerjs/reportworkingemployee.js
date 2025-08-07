//Access Browser onload event
window.addEventListener('load', () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/employee");

    designations = ajaxGetRequest("/designation/findall")
    fillDataIntoSelect(selectDesignation, 'Select Designation', designations, 'name');

    employeestatuses = ajaxGetRequest("/employeestatus/findall")
    fillDataIntoSelect(selectEmployeeStatus, 'Select status', employeestatuses, 'name');

    employees = ajaxGetRequest("/reportdataworkingemployee");

    //call table refresh function
    refreshEmployeeTable();

});

const generateReport = () => {
    employees = ajaxGetRequest("/reportdataemployee?status=" + JSON.parse(selectEmployeeStatus.value).id + "&designation=" + JSON.parse(selectDesignation.value).id);
    refreshEmployeeTable();
}

//create function for refresh table record
const refreshEmployeeTable = () => {

    // object count == table column count
    // string - number / string / date
    // function - object / array / boolean
    const displayProperty = [
        {property: 'empno', datatype: 'string'},
        {property: 'fullname', datatype: 'string'},
        {property: 'nic', datatype: 'string'},
        {property: 'mobile', datatype: 'string'},
        {property: 'email', datatype: 'string'},
        {property: getEmployeeStatus, datatype: 'function'}];

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list , 
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility);
    fillDataIntoTable(tableEmployeeReport, employees, displayProperty, refillEmployeeForm, deleteEmployee, printEmployee, false, userPrivilege);

    //call jQuery data table
    $('#tableEmployeeReport').dataTable();

}

const getEmployeeStatus = (rowOb) => {
    if (rowOb.employeestatus_id.name == 'Working') {
        return '<p class="working-status">' + rowOb.employeestatus_id.name + '</p>';

    }
    if (rowOb.employeestatus_id.name == 'Resign') {
        return '<p class="resign-status">' + rowOb.employeestatus_id.name + '</p>';

    }
    if (rowOb.employeestatus_id.name == 'Deleted') {
        return '<p class="delete-status">' + rowOb.employeestatus_id.name + '</p>';

    }
}


//delete employee record
const deleteEmployee = (rowOb, rowInd) => {
    const userConfirm = confirm('Are you sure to delete following employee \n' + rowOb.fullname);
    if (userConfirm) {
        //delete service
        let serverResponce = ajaxRequestBody("/employee", "DELETE", rowOb);
        if (serverResponce == "OK") {
            alert('Delete Sucessfully...! \n');
            //need to refresh table and form
            refreshEmployeeTable();
            formEmployee.reset();
            refreshEmployeeForm();
            //need to hide modal
            $('#modalEmployeeAddForm').modal('hide');
        } else {
            alert('Delete Not Sucessfully...! Have some errors \n' + serverResponce);
        }
    }


}


//create refill function
const refillEmployeeForm = (rowOb, rowInd) => {

}


//create print function
const printEmployee = (ob, rowInd) => {

    //need to get full object
    const employeePrint = ob;

    //tableEmployee.children[1],children[rowInd].style.backgroundColor = 'red';

}




















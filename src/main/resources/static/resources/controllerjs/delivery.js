//Access Browser onload event
window.addEventListener('load', () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Delivery");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call table refresh function
    refreshDeliveryTable();

    //call form refresh function
    refreshDeliveryForm();

});

//create function for refresh table record
const refreshDeliveryTable = () => {
    //create array for store employee data list

    deliveries = ajaxGetRequest("/delivery/findall");

    // object count == table column count
    // string - number / string / date
    // function - object / array / boolean
    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: getCOrderCode, datatype: 'function'},
        {property: getEmployeeName, datatype: 'function'},
        {property: 'date', datatype: 'string'},
        {property: getDeliveryStatus, datatype: 'function'}];

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list ,
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility);
    fillDataIntoTable(tableDelivery, deliveries, displayProperty, refillDeliveryForm, deleteDelivery, printDelivery, true, userPrivilege);

    //disable delete button
    deliveries.forEach((element, index) => {
        if (element.deliverystatus_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tableDelivery.children[1].children[index].children[6].children[1].disabled = "disabled";
            }
        }
    });

    //call jQuery data table
    $('#tableDelivery').dataTable();

}

const getCOrderCode = (ob) => {
    if (ob.customer_order_id == null) {
        return "";
    } else {
        return ob.customer_order_id.code;
    }
}

const getEmployeeName = (ob) => {
    return ob.employee_id.fullname;
}

const getDeliveryStatus = (rowOb) => {
    if (rowOb.deliverystatus_id.name == 'Delivered') {
        return '<p class="delivered-status">' + rowOb.deliverystatus_id.name + '</p>';

    }
    if (rowOb.deliverystatus_id.name == 'Pending') {
        return '<p class="pending-status">' + rowOb.deliverystatus_id.name + '</p>';

    }
    if (rowOb.deliverystatus_id.name == 'Cancelled') {
        return '<p class="cancel-status">' + rowOb.deliverystatus_id.name + '</p>';

    }
    if (rowOb.deliverystatus_id.name == 'Deleted') {
        return '<p class="delete-status">' + rowOb.deliverystatus_id.name + '</p>';

    }
}

//create function for refresh customer form
const refreshDeliveryForm = () => {
    //create empty object
    //employee = new Object();
    delivery = {};
    olddelivery = null;

    deliverystatuses = ajaxGetRequest("/deliverystatus/findall")
    fillDataIntoSelect(selectDeliveryStatus, 'Select status', deliverystatuses, 'name', 'Pending');
    delivery.deliverystatus_id = JSON.parse(selectDeliveryStatus.value);
    selectDeliveryStatus.style.border = "2px solid green";

    //get driver list from employee designation = driver
    employees = ajaxGetRequest("/employee/driverlist")
    fillDataIntoSelect(selectEmployee, 'Select driver', employees, 'fullname');

    //get corder list with delivery required
    corders = ajaxGetRequest("/corder/listdeliveryrequired");
    fillDataIntoSelect(selectCorder, "Select corder", corders, 'code');

    // corderListWithoutDelivery = ajaxGetRequest("/corder/listwithoutdelivery");
    // fillDataIntoSelect(selectCorder, "Select corder", corderListWithoutDelivery, 'code')

    //need to set default color
    textDate.style.border = '1px solid #dee2e6';

    // update button disable

    buttonUpdateDeli.disabled = "disabled";
    $("#buttonUpdateDeli").css("cursor", "not-allowed");

    if (userPrivilege.insert) {
        buttonAddDeli.disabled = "";
        $("#buttonAddDeli").css("cursor", "pointer");
    } else {
        buttonAddDeli.disabled = "disabled";
        $("#buttonAddDeli").css("cursor", "not-allowed");
    }
}


//delete employee record
const deleteDelivery = (rowOb, rowInd) => {
    const deliveryConfirm = confirm('Are you sure to delete following delivery \n' + rowOb.name);
    if (deliveryConfirm) {
        //delete service
        let serverResponce = ajaxRequestBody("/delivery", "DELETE", rowOb);
        if (serverResponce == "OK") {
            alert('Delete Sucessfully...! \n');
            //need to refresh table and form
            refreshDeliveryTable();
            formDelivery.reset();
            refreshDeliveryForm();
            //need to hide modal
            $('#modalDeliveryAddForm').modal('hide');
        } else {
            alert('Delete Not Sucessfully...! Have some errors \n' + serverResponce);
        }
    }


}


//create function for check form error
const checkError = () => {

    let errors = "";
    if (delivery.customer_order_id.code == null) {
        errors = errors + 'Please select customer order...! \n';
    }

    if (delivery.employee_id.fullname == null) {
        errors = errors + 'Please select employee...! \n';
    }

    if (delivery.date == null) {
        errors = errors + 'Please enter date...! \n';
    }

    if (delivery.deliverystatus_id.name == null) {
        errors = errors + 'Please select status...! \n';
    }

    return errors;
}

//create function for add button
const buttonDeliveryAdd = () => {
    console.log("Submit");
    console.log(delivery);

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm(' Are you sure to add following delivery...? \n '
            + '\n Customer order is : ' + delivery.customer_order_id.code
            + '\n Driver is : ' + delivery.empoyee_id
            + '\n Date is : ' + delivery.date
            + '\n Delivery Status is : ' + delivery.deliverystatus_id.name
        );

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            let ServerResponce = ajaxRequestBody("/delivery", "POST", delivery);

            // 4. check back end responce
            //if (serverResponce == 'OK') {
            if (new RegExp('^[0-9]{8}$').test(ServerResponce)) {
                alert('Save Sucessfully...! \n' + ServerResponce);
                //need to refresh table and form
                refreshDeliveryTable();
                formDelivery.reset();
                refreshDeliveryForm();
                //need to hide modal
                $('#modalDeliveryAddForm').modal('hide');
            } else {
                alert('Save Not Sucessfully...! Have some errors \n' + ServerResponce);
            }
        }

    } else {
        alert('Form has some errors \n' + formErrors);
    }

}

//create refill function
const refillDeliveryForm = (rowOb, rowInd) => {
    $('#modalDeliveryAddForm').modal('show');

    delivery = JSON.parse(JSON.stringify(rowOb));
    olddelivery = JSON.parse(JSON.stringify(rowOb));

    console.log(delivery);
    console.log(olddelivery);

    textDate.value = delivery.date;

    fillDataIntoSelect(selectCorder, 'Select corder', corders, 'code',
        delivery.customer_order_id.code);

    fillDataIntoSelect(selectEmployee, 'Select employee', employees, 'fullname',
        delivery.employee_id.fullname);

    fillDataIntoSelect(selectDeliveryStatus, 'Select status', deliverystatuses, 'name',
        delivery.deliverystatus_id.name);

    // Add button disable

    // update true nam button eka unable wenna one
    // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
    if (userPrivilege.update) {
        buttonUpdateDeli.disabled = "";
        $("#buttonUpdateDeli").css("cursor", "pointer");
    } else {
        buttonUpdateDeli.disabled = "disabled";
        $("#buttonUpdateDeli").css("cursor", "not-allowed");
    }

    buttonAddDeli.disabled = "disabled";
    $("#buttonAddDeli").css("cursor", "not-allowed");

}

//define method for check updates
const checkUpdate = () => {
    let updates = "";

    if (delivery.customer_order_id.code != olddelivery.customer_order_id.code) {
        updates = updates + "Customer Order is change \n";
    }

    if (delivery.employee_id.fullname != olddelivery.employee_id.fullname) {
        updates = updates + "Driver is change \n";
    }

    if (delivery.date != olddelivery.date) {
        updates = updates + "Date is change \n";
    }

    if (delivery.deliverystatus_id != olddelivery.deliverystatus_id) {
        updates = updates + "Delivery Status is change \n";
    }

    return updates;
}

//define function for customer update
const buttonDeliveryUpdate = () => {
    console.log("Update button");
    console.log(delivery);
    console.log(olddelivery);
    //check form error
    let errors = checkError();
    if (errors == "") {
        //check form update
        let updates = checkUpdate();
        if (updates != "") {
            // cell put services
            let userConfirm = confirm("Are you sure to update following changers.. ? \n" + updates);
            if (userConfirm) {
                let updateServicesResponces = ajaxRequestBody("/delivery", "PUT", delivery);
                if (updateServicesResponces == 'OK') {
                    alert('Update Sucessfully...! \n');
                    //need to refresh table and form
                    refreshDeliveryTable();
                    formDelivery.reset();
                    refreshDeliveryForm();
                    //need to hide modal
                    $('#modalDeliveryAddForm').modal('hide');
                } else {
                    alert('Update Not completed...! Have some errors \n' + updateServicesResponces);
                }
            }
        } else {
            alert("Nothing to update...!");
        }
        //cell put services

    } else {
        alert("form has following errors \n" + errors)
    }

    //check form update

    //cell put services
}

//create print function
const printDelivery = (ob, rowInd) => {

    //need to get full object
    const customerPrint = ob;

    //tableCustomer.children[1],children[rowInd].style.backgroundColor = 'red';

}
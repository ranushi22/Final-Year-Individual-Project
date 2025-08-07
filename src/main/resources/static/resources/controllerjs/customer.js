//Access Browser onload event
window.addEventListener('load', () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Customer");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call table refresh function
    refreshCustomerTable();

    //call form refresh function
    refreshCustomerForm();

});

//create function for refresh table record
const refreshCustomerTable = () => {
    //create array for store employee data list

    customers = ajaxGetRequest("/customer/findall");

    // object count == table column count
    // string - number / string / date
    // function - object / array / boolean
    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: 'name', datatype: 'string'},
        {property: 'mobile', datatype: 'string'},
        {property: 'email', datatype: 'string'},
        // { property: getCustomerStatus, datatype: 'function' }
    ];

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list ,
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility);
    fillDataIntoTablewithoutDelete(tableCustomer, customers, displayProperty, refillCustomerForm, printCustomer, true, userPrivilege);

    //disable delete button
    // customers.forEach((element , index) => {
    //     if (element.customerstatus_id.name == "Deleted") {
    //         if (userPrivilege.delete) {
    //             tableCustomer.children[1].children[index].children[6].children[1].disabled = "disabled";
    //         }
    //     }
    // });

    //call jQuery data table
    $('#tableCustomer').dataTable();

}

// const getCustomerStatus = (rowOb) => {
//     if (rowOb.customerstatus_id.name == 'Registered') {
//         return '<p class="registered-status">' + rowOb.customerstatus_id.name + '</p>';
//
//     }
//     if (rowOb.customerstatus_id.name == 'Deleted') {
//         return '<p class="delete-status">' + rowOb.customerstatus_id.name + '</p>';
//
//     }
// }

//create function for refresh customer form
const refreshCustomerForm = () => {
    //create empty object
    //employee = new Object();
    customer = {};
    oldcustomer = null;

    // customerstatuses = ajaxGetRequest("/customerstatus/findall");
    // fillDataIntoSelect(selectCustomerStatus, 'Select status', customerstatuses, 'name', 'Registered');
    // customer.customerstatus_id = JSON.parse(selectCustomerStatus.value);

    //need to set default color
    textName.style.border = '1px solid #dee2e6';
    textMobile.style.border = '1px solid #dee2e6';
    textEmail.style.border = '1px solid #dee2e6';
    textAddress.style.border = '1px solid #dee2e6';
    //textNote.style.border = '1px solid #dee2e6';
    //selectCustomerStatus.style.border = '2px solid green';

    // update button disable
    console.log(userPrivilege);

    buttonUpdateCus.disabled = "disabled";
    $("#buttonUpdateCus").css("cursor", "not-allowed");

    if (userPrivilege.insert) {
        buttonAddCus.disabled = "";
        $("#buttonAddCus").css("cursor", "pointer");
    } else {
        buttonAddCus.disabled = "disabled";
        $("#buttonAddCus").css("cursor", "not-allowed");
    }
}


//delete employee record
// const deleteCustomer = (rowOb , rowInd) => {
//     const customerConfirm = confirm('Are you sure to delete following customer \n' + rowOb.name);
//     if (customerConfirm) {
//         //delete service
//         let serverResponce = ajaxRequestBody("/customer" , "DELETE"  , rowOb);
//         if (serverResponce == "OK") {
//             alert('Delete Sucessfully...! \n');
//             //need to refresh table and form
//             refreshCustomerTable();
//             formCustomer.reset();
//             refreshCustomerForm();
//             //need to hide modal
//             $('#modalCustomerAddForm').modal('hide');
//         } else {
//             alert('Delete Not Sucessfully...! Have some errors \n' + serverResponce);
//         }
//     }
//
//
// }


//create function for check form error
const checkError = () => {

    let errors = "";
    if (customer.name == null) {
        errors = errors + 'Please enter valid name...! \n';
    }

    if (customer.mobile == null) {
        errors = errors + 'Please enter valid Mobile...! \n';
    }

    if (customer.email == null) {
        errors = errors + 'Please enter valid Email...! \n';
    }

    if (customer.address == null) {
        errors = errors + 'Please enter valid Address...! \n';
    }

    return errors;
}

//create function for add button
const buttonCustomerAdd = () => {
    console.log("Submit");
    console.log(customer);

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm(' Are you sure to add following customer...? \n '
            + '\n Name is : ' + customer.name
            + '\n Mobile is : ' + customer.mobile
            + '\n Email is : ' + customer.email
            + '\n Address is : ' + customer.address
        );

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            let ServerResponce = ajaxRequestBody("/customer", "POST", customer);

            // 4. check back end responce
            //if (ServerResponce == 'OK') {
            if (new RegExp('^[0-9]{8}$').test(ServerResponce)) {
                alert('Save Sucessfully...! \n' + ServerResponce);
                //need to refresh table and form
                refreshCustomerTable();
                formCustomer.reset();
                refreshCustomerForm();
                //need to hide modal
                $('#modalCustomerAddForm').modal('hide');
            } else {
                alert('Save Not Sucessfully...! Have some errors \n' + ServerResponce);
            }
        }

    } else {
        alert('Form has some errors \n' + formErrors);
    }

}

//create refill function
const refillCustomerForm = (rowOb, rowInd) => {
    $('#modalCustomerAddForm').modal('show');

    customer = JSON.parse(JSON.stringify(rowOb));
    oldcustomer = JSON.parse(JSON.stringify(rowOb));

    console.log(customer);
    console.log(oldcustomer);

    textName.value = customer.name;
    textMobile.value = customer.mobile;
    textEmail.value = customer.email;
    textAddress.value = customer.address;

    // if(customer.note == null)
    //     textNote.value = customer.note;
    // else textNote.value = "";


    // //selectEmployeeStatus
    // fillDataIntoSelect(selectCustomerStatus, 'Select status', customerstatuses, 'name',
    //     customer.customerstatus_id.name);

    // set valid color for element
    textName.style.border = "2px solid green";
    textMobile.style.border = "2px solid green";
    textEmail.style.border = "2px solid green";
    textAddress.style.border = "2px solid green";
    //textNote.style.border = "2px solid green";
    //selectCustomerStatus.style.border = "2px solid green";

    // Add button disable
    // update true nam button eka unable wenna one
    // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
    if (userPrivilege.update) {
        buttonUpdateCus.disabled = "";
        $("#buttonUpdateCus").css("cursor", "pointer");
    } else {
        buttonUpdateCus.disabled = "disabled";
        $("#buttonUpdateCus").css("cursor", "not-allowed");
    }

    buttonAddCus.disabled = "disabled";
    $("#buttonAddCus").css("cursor", "not-allowed");


}

//define method for check updates
const checkUpdate = () => {
    let updates = "";

    if (customer.name != oldcustomer.name) {
        updates = updates + "Name is change \n";
    }

    if (customer.mobile != oldcustomer.mobile) {
        updates = updates + "Mobile is change " + oldcustomer.mobile + " into " + customer.mobile + "\n";
    }

    if (customer.email != oldcustomer.email) {
        updates = updates + "Email is change \n";
    }

    if (customer.address != oldcustomer.address) {
        updates = updates + "Address is change \n";
    }

    // if (customer.note != oldcustomer.note) {
    //     updates = updates + "Note is change \n";
    // }

    // if (customer.customerstatus_id.name != oldcustomer.customerstatus_id.name) {
    //     updates = updates + "Customer Status is change \n";
    // }

    return updates;
}

//define function for customer update
const buttonCustomerUpdate = () => {
    console.log("Update button");
    console.log(customer);
    console.log(oldcustomer);
    //check form error
    let errors = checkError();
    if (errors == "") {
        //check form update
        let updates = checkUpdate();
        if (updates != "") {
            // cell put services
            let userConfirm = confirm("Are you sure to update following changers.. ? \n" + updates);
            if (userConfirm) {
                let updateServicesResponces = ajaxRequestBody("/customer", "PUT", customer);
                if (updateServicesResponces == 'OK') {
                    alert('Update Sucessfully...! \n');
                    //need to refresh table and form
                    refreshCustomerTable();
                    formCustomer.reset();
                    refreshCustomerForm();
                    //need to hide modal
                    $('#modalCustomerAddForm').modal('hide');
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
const printCustomer = (ob, rowInd) => {

    //need to get full object
    const customerPrint = ob;

    for (let i = 0; i < tableCustomer.children[1].children.length; i++) {
        tableCustomer.children[1].children[i].style.backgroundColor = 'white';
    }

    tableCustomer.children[1].children[rowInd].style.backgroundColor = '#ffef96';

    tdCode.innerText = customerPrint.code;
    tdName.innerText = customerPrint.name;
    tdMobile.innerText = customerPrint.mobile;
    tdEmail.innerText = customerPrint.email;
    //tdStatus.innerText = customerPrint.customerstatus_id.name;

    $('#modalPrintCustomer').modal('show');
}

const printCustomerTableButton = () => {
    newTab = window.open();
    newTab.document.write(
        '<head><title>Print Customer</title>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">Customer Detail</h2>' +
        printCustomerTable.outerHTML
    );

    // This is a time interval - anith paththa open wela mili second 1000k giyata passe thamai
    // function eka athula execute wenne
    // time out handler function eka run wenne mili second gana giyata passe
    setInterval(
        function () {
            newTab.print();
        }, 1000
    )

    //need to refresh table and form
    refreshCustomerTable();

    //need to hide modal
    $('#modalPrintCustomer').modal('hide');
}
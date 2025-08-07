//Access Browser onload event
window.addEventListener('load', () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Privilege");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call table refresh function
    refreshPrivilegeTable();

    //call form refresh function
    refreshPrivilegeForm();

});

//create function for refresh table record
const refreshPrivilegeTable = () => {
    //create array for store privilege data list

    privileges = ajaxGetRequest("/privilege/findall")


    // object count == table column count
    // string - number / string / date
    // function - object / array / boolean
    const displayProperty = [
        {property: getRole, datatype: 'function'},
        {property: getModule, datatype: 'function'},
        {property: getSelect, datatype: 'function'},
        {property: getInsert, datatype: 'function'},
        {property: getUpdate, datatype: 'function'},
        {property: getDelete, datatype: 'function'}];

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list , 
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility);
    fillDataIntoTable(tablePrivilege, privileges, displayProperty, refillPrivilegeForm, deletePrivilege, printPrivilge, true, userPrivilege);

    $('#tablePrivilege').dataTable();

}

//get Role name
const getRole = (ob) => {
    return ob.role_id.name;
}

//get module name
const getModule = (ob) => {
    return ob.module_id.name;
}

//get select privilege value
const getSelect = (ob) => {
    if (ob.sel) {
        return "Granted"
    } else {
        return "Not-Granted"
    }
}

//get insert privilege value
const getInsert = (ob) => {
    if (ob.inst) {
        return "Granted"
    } else {
        return "Not-Granted"
    }
}

//get update privilege value
const getUpdate = (ob) => {
    if (ob.upd) {
        return "Granted"
    } else {
        return "Not-Granted"
    }
}

//get delete privilege value
const getDelete = (ob) => {
    if (ob.del) {
        return "Granted"
    } else {
        return "Not-Granted"
    }
}

//define function for filter module list by given role id
const generateModuleList = () => {

    modulesByRole = ajaxGetRequest("/module/findallbyrole?roleid=" + JSON.parse(selectRole.value).id);
    fillDataIntoSelect(selectModule, 'Select Module', modulesByRole, 'name');
    selectModule.disabled = false;
}

//create function for refresh form
const refreshPrivilegeForm = () => {
    //create empty object
    //employee = new Object();
    privilege = {};

    //get data list for select element
    roles = ajaxGetRequest("/role/findall")
    fillDataIntoSelect(selectRole, 'Select Role', roles, 'name');
    selectRole.disabled = false;

    modules = ajaxGetRequest("/module/findall")
    fillDataIntoSelect(selectModule, 'Select Module', modules, 'name');
    selectModule.disabled = true;

    selectRole.style.border = "1px solid #dee2e6";
    selectModule.style.border = "1px solid #dee2e6";

    privilege.sel = false;
    privilege.inst = false;
    privilege.upd = false;
    privilege.del = false;

    labelCBSelect.innerText = "Not-Granted";
    labelCBInsert.innerText = "Not-Granted";
    labelCBUpdate.innerText = "Not-Granted";
    labelCBDelete.innerText = "Not-Granted";

    // update button disable
    console.log(userPrivilege);

    buttonUpdatePrivi.disabled = "disabled";
    //buttonEmployeeUpdate.style.cursor = "not-allowed";
    $("#buttonUpdatePrivi").css("cursor", "not-allowed");

    if (userPrivilege.insert) {
        buttonAddPrivi.disabled = "";
        $("#buttonAddPrivi").css("cursor", "pointer");
    } else {
        buttonAddPrivi.disabled = "disabled";
        $("#buttonAddPrivi").css("cursor", "not-allowed");
    }

}


//delete employee record
const deletePrivilege = (rowOb, rowInd) => {
    const userConfirm = confirm('Are you sure to delete following privilege \n' +
        "Role : " + rowOb.role_id.name +
        "\n Module : " + rowOb.module_id.name);
    if (userConfirm) {
        //delete service
        let serverResponce = ajaxRequestBody("/privilege", "DELETE", rowOb);
        if (serverResponce == "OK") {
            alert('Delete Sucessfully...! \n');
            //need to refresh table and form
            refreshPrivilegeTable();
            formPrivilege.reset();
            refreshPrivilegeForm();
            //need to hide modal
            $('#modalEmployeeAddForm').modal('hide');
        } else {
            alert('Delete Not Sucessfully...! Have some errors \n' + serverResponce);
        }
    }


}


//create function for check form error
const checkError = () => {

    // need to check all required property or feild

    let errors = '';

    if (privilege.role_id == null) {
        errors = errors + 'Please select Role...! \n';
    }

    if (privilege.module_id == null) {
        errors = errors + 'Please select Module Privilege...! \n';
    }

    if (privilege.sel == null) {
        errors = errors + 'Please select Select Privilege...! \n';
    }
    if (privilege.inst == null) {
        errors = errors + 'Please select Insert Privilege...! \n';
    }

    if (privilege.upd == null) {
        errors = errors + 'Please select Update Privilege...! \n';
    }

    if (privilege.del == null) {
        errors = errors + 'Please select Delete Privilege...! \n';
    }


    return errors;
}

//create function for add button
const buttonPrivilegeAdd = () => {
    //console.log('Add button Click Event');
    console.log("Submit");
    console.log(privilege);

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == '') {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm('Are you sure to add following Privilege record...? \n'
            + '\n Role : ' + privilege.role_id.name
            + '\n Module : ' + privilege.module_id.name
        );

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            let serverResponce = ajaxRequestBody("/privilege", "POST", privilege);

            // 4. check back end responce
            if (serverResponce == 'OK') {
                alert('Save Sucessfully...! \n');
                //need to refresh table and form
                refreshPrivilegeTable();
                formPrivilege.reset();
                refreshPrivilegeForm();
                //need to hide modal
                $('#modalPrivilegeAddForm').modal('hide');
            } else {
                alert('Save Not Sucessfully...! Have some errors \n' + serverResponce);
            }
        }

    } else {
        alert('Form has some errors \n' + formErrors);
    }

}

//create refill function
const refillPrivilegeForm = (rowOb, rowInd) => {
    $('#modalPrivilegeAddForm').modal('show');

    privilege = JSON.parse(JSON.stringify(rowOb));
    oldprivilege = JSON.parse(JSON.stringify(rowOb));

    //get data list for select element
    roles = ajaxGetRequest("/role/findall")
    fillDataIntoSelect(selectRole, 'Select Role', roles, 'name', privilege.role_id.name);
    selectRole.disabled = true;

    modules = ajaxGetRequest("/module/findall")
    fillDataIntoSelect(selectModule, 'Select Module', modules, 'name', privilege.module_id.name);
    selectModule.disabled = true;

    //set valid color for element
    if (privilege.sel) {
        checkBoxSelect.checked = true;
        labelCBSelect.innerText = "Granted";
    } else {
        checkBoxSelect.checked = false;
        labelCBSelect.innerText = "Not-Granted";
    }

    if (privilege.inst) {
        checkBoxInsert.checked = true;
        labelCBInsert.innerText = "Granted";
    } else {
        checkBoxInsert.checked = false;
        labelCBInsert.innerText = "Not-Granted";
    }

    if (privilege.upd) {
        checkBoxUpdate.checked = true;
        labelCBUpdate.innerText = "Granted";
    } else {
        checkBoxUpdate.checked = false;
        labelCBUpdate.innerText = "Not-Granted";
    }

    if (privilege.del) {
        checkBoxDelete.checked = true;
        labelCBDelete.innerText = "Granted";
    } else {
        checkBoxDelete.checked = false;
        labelCBDelete.innerText = "Not-Granted";
    }

    // Add button disable

    // update true nam button eka unable wenna one
    // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
    if (userPrivilege.update) {
        buttonUpdatePrivi.disabled = "";
        $("#buttonUpdatePrivi").css("cursor", "pointer");
    } else {
        buttonUpdatePrivi.disabled = "disabled";
        $("#buttonUpdatePrivi").css("cursor", "not-allowed");
    }
    buttonAddPrivi.disabled = "disabled";
    $("#buttonAddPrivi").css("cursor", "not-allowed");

}

//define method for check updates
const checkUpdate = () => {
    let updates = "";

    if (privilege.sel != oldprivilege.sel) {
        updates = updates + "Select privilege is change \n";
    }

    if (privilege.inst != oldprivilege.inst) {
        updates = updates + "Insert privilege is change \n";
    }

    if (privilege.upd != oldprivilege.upd) {
        updates = updates + "Update privilege is change \n";
    }

    if (privilege.del != oldprivilege.del) {
        updates = updates + "Delete privilege is change \n";
    }

    if (privilege.role_id.name != oldprivilege.role_id.name) {
        updates = updates + "Role is change \n"
    }

    if (privilege.module_id.name != oldprivilege.module_id.name) {
        updates = updates + "Module is change \n"
    }

    return updates;
}

//define function for employee update
const buttonPrivilegeUpdate = () => {
    console.log("Update button");
    console.log(privilege);
    console.log(oldprivilege);
    //check form error
    let errors = checkError();
    if (errors == "") {
        //check form update
        let updates = checkUpdate();
        if (updates != "") {
            // cell put services
            let userConfirm = confirm("Are you sure to update following changes.. ? \n" + updates);
            if (userConfirm) {
                let updateServicesResponces = ajaxRequestBody("/privilege", "PUT", privilege);
                if (updateServicesResponces == 'OK') {
                    alert('Update Sucessfully...! \n');
                    //need to refresh table and form
                    refreshPrivilegeTable();
                    formPrivilege.reset();
                    refreshPrivilegeForm();
                    //need to hide modal
                    $('#modalPrivilegeAddForm').modal('hide');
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
//create print function
const printPrivilge = (ob, rowInd) => {

    //need to get full object
    const privilegePrint = ob;

    for (let i = 0; i < tablePrivilege.children[1].children.length; i++) {
        tablePrivilege.children[1].children[i].style.backgroundColor = 'white';
    }

    tablePrivilege.children[1].children[rowInd].style.backgroundColor = 'pink';


    tdRole.innerText = privilegePrint.role_id.name;
    tdModule.innerText = privilegePrint.module_id.name;
    tdSelect.innerText = privilegePrint.sel;
    tdInsert.innerText = privilegePrint.inst;
    tdUpdate.innerText = privilegePrint.upd;
    tdDelete.innerText = privilegePrint.del;


    $('#modalPrintPrivilege').modal('show');
}

const printPrivilegeTableButton = () => {
    newTab = window.open();
    newTab.document.write(
        '<head><title>Print Privilege</title>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">Privilege Detail</h2>' +
        printPrivilegeTable.outerHTML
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
    refreshPrivilegeTable();

    //need to hide modal
    $('#modalPrintPrivilege').modal('hide');
}

//create function for print employee table
const printPrivilegeFullTable = () => {
    const newTab = window.open();
    newTab.document.write(
        '<head><title>Print Privilege</title>' +
        '<script src="resources/js/jquery.js"></script>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">Privilege Details</h2>' +
        tablePrivilege.outerHTML +
        '<script>$(".modify-button").css("display","none")</script>'
    );

    // This is a time interval - anith paththa open wela mili second 1000k giyata passe thamai
    // function eka athula execute wenne
    // time out handler function eka run wenne mili second gana giyata passe
    setInterval(
        function () {
            newTab.print();
        }, 1000
    )

}
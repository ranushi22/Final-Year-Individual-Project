//Access Browser onload event
window.addEventListener('load', () => {

    //privilege object eka global kara hamathanama use karanna oneh nissa
    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Employee");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call table refresh function
    refreshEmployeeTable();

    //call form refresh function
    refreshEmployeeForm();

});

//create function for refresh table record
const refreshEmployeeTable = () => {
    //create array for store employee data list

    employees = ajaxGetRequest("/employee/findall")


    // object count == table column count
    //data types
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
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility, privilegeOb);

    //table ekata data fill weddima button tika generate wenawa
    fillDataIntoTable(tableEmployee, employees, displayProperty, refillEmployeeForm, deleteEmployee, printEmployee, true, userPrivilege);

    //disable delete button
    employees.forEach((element, index) => {
        if (element.employeestatus_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tableEmployee.children[1].children[index].children[7].children[1].disabled = "disabled";
            }
        }
    });

    //call jQuery data table
    $('#tableEmployee').dataTable();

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

//create function for refresh employee form
const refreshEmployeeForm = () => {
    //create empty object
    //employee = new Object();
    employee = {};           //new object ekath puluwan
    oldemployee = null;

    //get data list for select element
    designations = ajaxGetRequest("/designation/findall")
    fillDataIntoSelect(selectDesignation, 'Select Designation', designations, 'name');

    employeestatuses = ajaxGetRequest("/employeestatus/findall")
    fillDataIntoSelect(selectEmployeeStatus, 'Select status', employeestatuses, 'name', 'Working');
    employee.employeestatus_id = JSON.parse(selectEmployeeStatus.value)

//need to empty all element
//      textNIC.value = '';
//     dateDOB.value = '';
//     selectCivilStatus.value = '';

    //set min value
    //dateDOB.min =  '2023-12-21';
    //dateDOB.max =  '2023-12-31';

    let currentDate = new Date();
    console.log('Date', currentDate);
    console.log('year', currentDate.getFullYear());//
    console.log('month', currentDate.getMonth()); // -- month array [0-11]
    console.log('day', currentDate.getDate());//range 0-31

    let minDate = new Date();
    let maxDate = new Date();

    let minMonth = minDate.getMonth();
    if (minMonth < 10) {
        minMonth = '0' + minMonth
    }

    let minDay = minDate.getDate();
    if (minDay < 10) {
        minDay = '0' + minDay;
    }
    minDate.setFullYear(minDate.getFullYear() - 60);

    dateDOB.min = minDate.getFullYear() + '-' + minMonth + '-' + minDay;

    let maxMonth = maxDate.getMonth();
    if (maxMonth < 10) {
        maxMonth = '0' + maxMonth;
    }

    let maxDay = maxDate.getDate();
    if (maxDay < 10) {
        maxDay = '0' + maxDay;
    }

    maxDate.setFullYear(maxDate.getFullYear() - 18);

    dateDOB.max = maxDate.getFullYear() + '-' + maxMonth + '-' + maxDay;


    // checkboxActive.checked = 'checked';
    // labelCBActive.innerText = 'Active';
    // employee.active = true;

//need to set default color
    textFullName.style.border = '1px solid #dee2e6';
    textCallingName.style.border = '1px solid #dee2e6';
    textNIC.style.border = '1px solid #dee2e6';
    radioGenderMale.style.border = '1px solid #dee2e6';
    radioGenderFemale.style.border = '1px solid #dee2e6';
    dateDOB.style.border = '1px solid #dee2e6';
    textMobile.style.border = '1px solid #dee2e6';
    textLandNo.style.border = '1px solid #dee2e6';
    textEmail.style.border = '1px solid #dee2e6';
    textAddress.style.border = '1px solid #dee2e6';
    textNote.style.border = '1px solid #dee2e6';
    selectDesignation.style.border = '1px solid #dee2e6';
    selectCivilStatus.style.border = '1px solid #dee2e6';
    selectEmployeeStatus.style.border = '2px solid green';

    //need to empty all static elements
    textFullName.value = "";
    textCallingName.value = "";
    textNIC.value = "";
    dateDOB.value = "";
    textMobile.value = "";
    textLandNo.value = "";
    textEmail.value = "";
    textAddress.value = "";
    textNote.value = "";

    // update button disable
    buttonUpdateEmployee.disabled = "disabled";
    //buttonEmployeeUpdate.style.cursor = "not-allowed";
    $("#buttonUpdateEmployee").css("cursor", "not-allowed");

    if (userPrivilege.insert) {
        buttonAddEmployee.disabled = "";
        $("#buttonAddEmployee").css("cursor", "pointer");
    } else {
        buttonAddEmployee.disabled = "disabled";
        $("#buttonAddEmployee").css("cursor", "not-allowed");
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


//function for generate calling name values
const genarateCallingNameValues = () => {
    const callingnames = document.querySelector('#callingnames');
    callingnames.innerHTML = '';

    callingNamePartList = textFullName.value.split(' ');
    callingNamePartList.forEach(item => {
        const option = document.createElement('option');
        option.value = item;
        callingnames.appendChild(option);
    });
}

//create function for validate callingname
const textCallingNameValidator = (feild) => {
    const callingNameValue = feild.value;
    let cNameExt = false;

    for (let element of callingNamePartList) {
        if (element == callingNameValue) {
            cNameExt = true;
            break;
        }
    }

    //0 -  // -1
    //let extIndex = callingNamePartList.map(cname => cname).indexOf(callingNameValue);
    if (cNameExt) {
        //valid
        feild.style.border = '2px solid green';
        employee.callingname = callingNameValue;
    } else {
        //invalid
        feild.style.border = '2px solid red'
        employee.callingname = null;
    }
}

//create function for check form error
const checkError = () => {

    let errors = "";
    if (employee.fullname == null) {
        errors = errors + 'Please enter valid full name...! \n';
    }

    if (employee.callingname == null) {
        errors = errors + 'Please enter valid calling name...! \n';
    }

    if (employee.nic == null) {
        errors = errors + 'Please enter valid nic...! \n';
    }

    if (employee.email == null) {
        errors = errors + 'Please enter valid email...! \n';
    }

    if (employee.mobile == null) {
        errors = errors + 'Please enter valid mobile...! \n';
    }

    if (employee.address == null) {
        errors = errors + 'Please enter valid address...! \n';
    }

    if (employee.gender == null) {
        errors = errors + 'Please enter valid gender...! \n';
    }

    if (employee.civilstatus == null) {
        errors = errors + 'Please enter valid civil status...! \n';
    }

    if (employee.dateofbirth == null) {
        errors = errors + 'Please enter valid date of birth...! \n';
    }

    return errors;
}

//create function for add button
const buttonEmployeeAdd = () => {
    console.log("Submit");
    console.log(employee);

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm(' Are you sure to add following employee...? \n '
            + '\n Full name is : ' + employee.fullname
            + '\n Calling name is : ' + employee.callingname
            + '\n Nic is : ' + employee.nic
            + '\n Email is : ' + employee.email
            + '\n Mobile is : ' + employee.mobile
            + '\n Land No is : ' + employee.landno
            + '\n Address is : ' + employee.address
            + '\n Note is : ' + employee.note
            + '\n Gender is : ' + employee.gender
            + '\n Date of Birth is : ' + employee.dateofbirth
            + '\n Civil Status is : ' + employee.civilstatus
            + '\n Employee Status is : ' + employee.employeestatus_id.name
            + '\n Designation is : ' + employee.designation_id.name
        );

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            let ServerResponce = ajaxRequestBody("/employee", "POST", employee);

            // 4. check back end responce
            //if (serverResponce == 'OK') {
            if (new RegExp('^[0-9]{8}$').test(ServerResponce)) {
                alert('Save Sucessfully...! \n' + ServerResponce);
                //need to refresh table and form
                refreshEmployeeTable();
                formEmployee.reset();
                refreshEmployeeForm();
                //need to hide modal
                $('#modalEmployeeAddForm').modal('hide');
            } else {
                alert('Save Not Sucessfully...! Have some errors \n' + ServerResponce);
            }
        }

    } else {
        alert('Form has some errors \n' + formErrors);
    }

}

//create refill function
const refillEmployeeForm = (rowOb, rowInd) => {
    $('#modalEmployeeAddForm').modal('show');//

    employee = JSON.parse(JSON.stringify(rowOb));
    oldemployee = JSON.parse(JSON.stringify(rowOb));

    console.log(employee);
    console.log(oldemployee);

    textFullName.value = employee.fullname;
    textCallingName.value = employee.callingname;
    textNIC.value = employee.nic;
    dateDOB.value = employee.dateofbirth;
    textMobile.value = employee.mobile;
    //textLandNo.value = employee.landno;
    textEmail.value = employee.email;
    textAddress.value = employee.address;
    //textNote.value = employee.note;
    selectCivilStatus.value = employee.civilstatus;

    //landno and note can be null
    if (employee.landno != null)
        textLandNo.value = employee.landno;
    else textLandNo.value = "";

    if (employee.note != null)
        textNote.value = employee.note;
    else textNote.value = "";

    //gender
    if (employee.gender == "Male") {
        radioGenderMale.checked = true;
    } else {
        radioGenderFemale.checked = true;
    }

    //selectDesignation
    fillDataIntoSelect(selectDesignation, 'Select Designation', designations, 'name',
        employee.designation_id.name);

    //selectEmployeeStatus
    fillDataIntoSelect(selectEmployeeStatus, 'Select status', employeestatuses, 'name',
        employee.employeestatus_id.name);


    // set valid color for element
    textFullName.style.border = "2px solid green";
    textCallingName.style.border = "2px solid green";
    textNIC.style.border = "2px solid green";
    dateDOB.style.border = "2px solid green";
    textMobile.style.border = "2px solid green";
    textEmail.style.border = "2px solid green";
    textAddress.style.border = "2px solid green";
    selectCivilStatus.style.border = "2px solid green";
    selectDesignation.style.border = "2px solid green";
    selectEmployeeStatus.style.border = "2px solid green";


    if (employee.landno != null)
        textLandNo.style.border = "2px solid green";
    else textLandNo.style.border = "'1px solid #dee2e6'";

    if (employee.note != null)
        textNote.style.border = "2px solid green";
    else textNote.style.border = "'1px solid #dee2e6'";

    // Add button disable

    // update true nam button eka unable wenna one
    // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
    if (userPrivilege.update) {
        buttonUpdateEmployee.disabled = "";
        $("#buttonUpdateEmployee").css("cursor", "pointer");
    } else {
        buttonUpdateEmployee.disabled = "disabled";
        $("#buttonUpdateEmployee").css("cursor", "not-allowed");
    }

    buttonAddEmployee.disabled = "disabled";
    $("#buttonAddEmployee").css("cursor", "not-allowed");

}

//define method for check updates
const checkUpdate = () => {
    let updates = "";

    if (employee.fullname != oldemployee.fullname) {
        updates = updates + "Fullname is change \n";
    }

    if (employee.callingname != oldemployee.callingname) {
        updates = updates + "Callingname is change \n";
    }

    if (employee.nic != oldemployee.nic) {
        updates = updates + "Nic is change \n";
    }

    if (employee.dateofbirth != oldemployee.dateofbirth) {
        updates = updates + "Date of Birth is change \n";
    }

    if (employee.mobile != oldemployee.mobile) {
        updates = updates + "Mobile is change " + oldemployee.mobile + " into " + employee.mobile + "\n";
    }

    if (employee.email != oldemployee.email) {
        updates = updates + "Email is change \n";
    }

    if (employee.address != oldemployee.address) {
        updates = updates + "Address is change \n";
    }

    if (employee.landno != oldemployee.landno) {
        updates = updates + "Land No is change \n";
    }

    if (employee.note != oldemployee.note) {
        updates = updates + "Note is change \n";
    }

    if (employee.gender != oldemployee.gender) {
        updates = updates + "Gender is change \n";
    }

    if (employee.designation_id.name != oldemployee.designation_id.name) {
        updates = updates + "Designation is change \n";
    }

    if (employee.civilstatus != oldemployee.civilstatus) {
        updates = updates + "Civil Status is change \n";
    }

    if (employee.employeestatus_id.name != oldemployee.employeestatus_id.name) {
        updates = updates + "Employee Status is change \n";
    }

    return updates;
}

//define function for employee update
const buttonEmployeeUpdate = () => {
    console.log("Update button");
    console.log(employee);
    console.log(oldemployee);
    //check form error
    let errors = checkError();
    if (errors == "") {
        //check form update
        let updates = checkUpdate();
        if (updates != "") {
            // need to get user confirmation
            let userConfirm = confirm("Are you sure to update following changers.. ? \n" + updates);
            if (userConfirm) {
                //cal PUT services
                let updateServicesResponces = ajaxRequestBody("/employee", "PUT", employee);
                if (updateServicesResponces == 'OK') {
                    alert('Update Sucessfully...! \n');
                    //need to refresh table and form
                    refreshEmployeeTable();
                    formEmployee.reset();
                    refreshEmployeeForm();
                    //need to hide modal
                    $('#modalEmployeeAddForm').modal('hide');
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
}

//create print function
const printEmployee = (ob, rowInd) => {

    //need to get full object
    const employeePrint = ob;

    for (let i = 0; i < tableEmployee.children[1].children.length; i++) {
        tableEmployee.children[1].children[i].style.backgroundColor = 'white';
    }

    tableEmployee.children[1].children[rowInd].style.backgroundColor = '#ffef96';


    tdNum.innerText = employeePrint.empno;
    tdFullname.innerText = employeePrint.fullname;
    tdCallingname.innerText = employeePrint.callingname;
    tdNic.innerText = employeePrint.nic;
    tdGender.innerText = employeePrint.gender;
    tdDob.innerText = employeePrint.dateofbirth;
    tdMobile.innerText = employeePrint.mobile;
    tdLand.innerText = employeePrint.landno;
    tdEmail.innerText = employeePrint.email;
    tdAddress.innerText = employeePrint.address;
    tdDesignation.innerText = employeePrint.designation_id.name;
    tdCivilStatus.innerText = employeePrint.civilstatus;
    tdStatus.innerText = employeePrint.employeestatus_id.name;

    //option 1

//     const newTab = window.open();
//     newTab.document.write(
//         '<head><title>Print Employee</title>' +
//         '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
//         'min.css">'+
//         '</head>' +
//         '<h2 style="margin-top: 100px">Employee Detail</h2>' +
//     printEmployeeTable.outerHTML +
//         '<script>printEmployeeTable.removeAttribute("style");</script>'
// );
//
//     setInterval(
//         function () {
//             newTab.print();
//         } , 1000
//     )

    //option 2
    $('#modalPrintEmployee').modal('show');

    //need to refresh table
    //refreshEmployeeTable();


}

const printEmployeeTableButton = () => {
    newTab = window.open();
    newTab.document.write(
        '<head><title>Print Employee</title>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">Employee Detail</h2>' +
        printEmployeeTable.outerHTML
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
    refreshEmployeeTable();

    //need to hide modal
    $('#modalPrintEmployee').modal('hide');
}

//create function for print employee table
const printEmployeeFullTable = () => {
    const newTab = window.open();
    newTab.document.write(
        '<head><title>Print Employee</title>' +
        '<script src="resources/js/jquery.js"></script>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">Employee Details</h2>' +
        tableEmployee.outerHTML +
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


//create function for generate age
const generateAge = (element) => {
    let dob = element.value;

    let currentDate = new Date();
    let dateDOB = new Date(dob);

    console.log(currentDate);
    console.log(dateDOB);

    let diffTime = currentDate.getTime() - dateDOB.getTime();
    let difDate = new Date(diffTime);

    let age = Math.abs(difDate.getFullYear() - 1970);   // js Math class eka acccess karanawa  ---> Math.abs function eken puluwan apita adu karana pathi maru karanna
    console.log(" Age is : " + age);

}

//generate gender and dob
const generateGenderDOB = (element) => {

    let nicValue = element.value;
    let year, month, date;
    let days;
    let dob;  //string value
    let gender;

    if (new RegExp('^(([0-9]{9}[VvXxSs])|([0-9]{12}))$').test(nicValue)) {
        if (nicValue.length == 10) {
            year = "19" + nicValue.substring(0, 2);
            days = nicValue.substring(2, 5);
        }
        if (nicValue.length == 12) {
            year = nicValue.substring(0, 4);
            days = nicValue.substring(4, 7);
        }

        console.log(year);
        console.log(days);

// no of dates 500 ta adui nam male, wadi nam female
        if (days < 500) {
            radioGenderMale.checked = true;
        } else {
            radioGenderFemale.checked = true;
            days = days - 500;
        }
        console.log(days);
        let DOBDate = new Date(year);  // DOBDate ---> date object

        console.log(DOBDate);

        if (year % 4 != 0) {    ///adhika auruddak nam
            DOBDate.setDate(parseInt(days) - 1);
        } else {
            DOBDate.setDate(parseInt(days));
        }
        //DOBDate.setDate(DOBDate.getDate() + parseInt(days) - 1);
        console.log(DOBDate);

        month = DOBDate.getMonth() + 1;
        if (month < 10) month = "0" + month;
        date = DOBDate.getDate();
        if (date < 10) date = "0" + date;

        dob = year + "-" + month + "-" + date;
        dateDOB.value = dob;
    }


    employee.gender = radioGenderMale.value && radioGenderFemale.value;  // bind value

    employee.dateofbirth = dateDOB.value;
    dateDOB.style.border = "2px solid green";

}




















//browser onload event
window.addEventListener('load', () => {
    console.log('on load');

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/User");

    $('[data-bs-toggle="tooltip"]').tooltip();

    //call table refresh function
    refreshUserTable();

    //call form refresh function
    refreshUserForm();

});

//create function refresh table
const refreshUserTable = () => {

    const users = ajaxGetRequest("/user/findall");

    //column count = object count
    //string - number / string / date
    //function - object / array / boolean
    const displayPropertyList = [
        {datatype: 'function', property: getEmployee},
        {datatype: 'string', property: 'username'},
        {datatype: 'string', property: 'email'},
        {datatype: 'function', property: getRole},
        {datatype: 'function', property: getUserStatus}
    ];

    //call fill Data into table
    //(tableid, dataList, propertyList)
    fillDataIntoTable(tableUser, users, displayPropertyList, userFormRefill, userDelete, printUser, true, userPrivilege);

    //disable delete button
    users.forEach((element, index) => {
        if (element.status == false) {
            tableUser.children[1].children[index].children[6].children[1].disabled = "disabled";
        }
    });

    //call jQuery data table
    $('#tableUser').dataTable();
}

const getEmployee = (ob) => {
    return ob.employee_id.fullname;
}

const getRole = (ob) => {
    //return ob.role_id.name;
    //return "role";
    let userRoles = "";
    ob.roles.forEach((element, index) => {
        if (index == ob.roles.length - 1) {
            userRoles = userRoles + element.name;
        } else {
            userRoles = userRoles + element.name + " , ";
        }

    });

    return userRoles;

    //return userRoles;
}

const getUserStatus = (ob) => {
    if (ob.status) {
        return '<p style="border-radius: 10px; " class="bg-success fw-bold text-center p-2">Active</p>';
    } else {
        return '<p style="border-radius: 10px; " class="bg-danger fw-bold text-center p-2">Not-Active</p>';
    }
}


//define function form refresh
const refreshUserForm = () => {

    //create new object call user
    //user = new Object();
    //olduser = null;

    user = {};
    olduser = null;
    user.roles = new Array();

    //employee list without user account
    employeeListWithoutUserAccount = ajaxGetRequest("/employee/listwithoutuseraccount");
    fillDataIntoSelect(selectEmployee, 'Select Employee', employeeListWithoutUserAccount, 'fullname');

    //set auto binding
    user.status = true;

    //set default color
    selectEmployee.style.border = "2px solid #dee2e6";
    textUserName.style.border = "2px solid #dee2e6";
    textPassword.style.border = "2px solid #dee2e6";
    textRTPassword.style.border = "2px solid #dee2e6";
    textEmail.style.border = "2px solid #dee2e6";
    textNote.style.border = "2px solid #dee2e6";

    // need to get role list
    roles = ajaxGetRequest("/role/listwithoutadmin");
    divRoles.innerHTML = "";

    roles.forEach(role => {

        div = document.createElement('div');
        inputCHK = document.createElement('input');
        inputCHK.type = "checkbox";

        div.className = "form-check form-check-inline";

        inputCHK.className = "form-check-input";
        inputCHK.id = "chk" + role.name;

        inputCHK.onchange = function () {
            if (this.checked) {
                user.roles.push(role);
            } else {
                let extIndex = user.roles.map(item => item.name).indexOf(role.name);
                if (extIndex != -1) {
                    user.roles.splice(extIndex, 1);
                }
            }

        }

        let extURoleIndex = user.roles.map(item => item.name).indexOf(role.name);
        if (extURoleIndex != -1) {
            inputCHK.checked = true;
        }

        const label = document.createElement('label');
        label.className = "form-check-label fw-bold";
        label.for = inputCHK.id;
        label.innerText = role.name;

        div.appendChild(inputCHK);
        div.appendChild(label);

        divRoles.appendChild(div);
    });

    // update button disable
    console.log(userPrivilege);

    buttonUpdateUser.disabled = "disabled";
    //buttonEmployeeUpdate.style.cursor = "not-allowed";
    $("#buttonUpdateUser").css("cursor", "not-allowed");

    if (userPrivilege.insert) {
        buttonAddUser.disabled = "";
        $("#buttonAddUser").css("cursor", "pointer");
    } else {
        buttonAddUser.disabled = "disabled";
        $("#buttonAddUser").css("cursor", "not-allowed");
    }
}

//user form refill function
const userFormRefill = (ob, rowIndex) => {
    $('#modalUserAddForm').modal('show');

    user = JSON.parse(JSON.stringify(ob));
    olduser = JSON.parse(JSON.stringify(ob));

    console.log(user);
    console.log(olduser);

    textUserName.value = user.username;
    textEmail.value = user.email;
    textNote.value = user.note;
    //textPassword.disabled = "disabled";
    //textRTPassword.disabled = "disabled";

    // need to get role list
    roles = ajaxGetRequest("/role/listwithoutadmin");
    divRoles.innerHTML = "";

    roles.forEach(role => {

        div = document.createElement('div');
        inputCHK = document.createElement('input');
        inputCHK.type = "checkbox";

        div.className = "form-check form-check-inline";

        inputCHK.className = "form-check-input";
        inputCHK.id = "chk" + role.name;

        inputCHK.onchange = function () {
            if (this.checked) {
                user.roles.push(role);
            } else {
                let extIndex = user.roles.map(item => item.name).indexOf(role.name);
                if (extIndex != -1) {
                    user.roles.splice(extIndex, 1);
                }
            }

        }

        let extURoleIndex = user.roles.map(item => item.name).indexOf(role.name);
        if (extURoleIndex != -1) {
            inputCHK.checked = true;
        }

        const label = document.createElement('label');
        label.className = "form-check-label fw-bold";
        label.for = inputCHK.id;
        label.innerText = role.name;

        div.appendChild(inputCHK);
        div.appendChild(label);

        divRoles.appendChild(div);
    });

    if (user.status) {
        chkUserStatus.checked = true;
        chkLblUserStatus.innerText = 'User Account is Active';
    } else {
        chkUserStatus.checked = false;
        chkLblUserStatus.innerText = 'User Account is Not-Active';
    }

    employeeListWithoutUserAccount.push(user.employee_id);
    fillDataIntoSelect(selectEmployee, 'Select Employee', employeeListWithoutUserAccount, 'fullname', user.employee_id.fullname);


    // add button disable

    // update true nam button eka unable wenna one
    // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
    if (userPrivilege.update) {
        buttonUpdateUser.disabled = "";
        $("#buttonUpdateUser").css("cursor", "pointer");
    } else {
        buttonUpdateUser.disabled = "disabled";
        $("#buttonUpdateUser").css("cursor", "not-allowed");
    }

    buttonAddUser.disabled = "disabled";
    $("#buttonAddUser").css("cursor", "not-allowed");

}

//define function for check form updates
const checkUpdate = () => {
    let updates = "";

    if (user.username != olduser.username) {
        updates = updates + "Username is changed \n";
    }

    if (user.email != olduser.email) {
        updates = updates + "User email is changed \n";
    }

    if (user.employee_id.name != olduser.employee_id.name) {
        updates = updates + "Employee is changed \n";
    }

    if (user.roles.length != olduser.roles.length) {
        updates = updates + "Role is changed...! \n"
    } else {
        for (let element of user.roles) {
            let extRoleCount = olduser.roles.map(item => item.id).indexOf(element.id);

            if (extRoleCount == -1) {
                updates = updates + " Role is changed \n";
                break;
            }
        }
    }
    if (user.status != olduser.status) {
        updates = updates + "User Status is change \n";
    }


    return updates;
}

//define user update function
const buttonUserUpdate = () => {
    console.log("Update button")
    console.log(user);
    console.log(olduser);

    //check form error
    let errors = checkUserFormError();
    if (errors == "") {
        //check update availability
        let updates = checkUpdate();
        if (updates != "") {
            //need to get user confirmation
            let userConfirm = confirm("Are you sure to update following changers...? \n" + updates);
            if (userConfirm) {
                //call PUT services
                let putServiceResponce = ajaxRequestBody("/user", "PUT", user);
                if (putServiceResponce == "OK") {
                    alert("Update Successfully...!");
                    refreshUserTable();
                    userForm.reset();
                    refreshUserForm();
                    //need to hide modal
                    $('#modalUserAddForm').modal('hide');
                } else {
                    alert("Failed to update changes...! \n" + putServiceResponce)
                }
            }
        } else {
            alert("Nothing to update...!")
        }


    } else {
        alert("Form has following errors... Please check again \n" + errors);
    }


}

//user delete function
const userDelete = (ob, rowIndex) => {

    const userConfirm = confirm('Are you sure to delete following user account \n' +
        '\n Employee is : ' + ob.employee_id.fullname +
        '\n User Name is : ' + ob.username +
        '\n email is : ' + ob.email);

    if (userConfirm) {

        //request delete service
        const deleteServerResponce = ajaxRequestBody("/user", "DELETE", ob);
        if (deleteServerResponce == 'OK') {
            alert('User Delete Successfully...!');
            refreshUserTable();
        } else {
            alert('User Delete Not Successfully, You have following errors\n'
                + deleteServerResponce);
        }
    } else {
        refreshUserTable();

    }
}

//user print function
const printUser = (ob, rowInd) => {

    //need to get full object
    const userPrint = ob;

    for (let i = 0; i < tableUser.children[1].children.length; i++) {
        tableUser.children[1].children[i].style.backgroundColor = 'white';
    }

    tableUser.children[1].children[rowInd].style.backgroundColor = 'pink';

    tdEmpName.innerText = userPrint.employee_id.fullname;
    tdUsername.innerText = userPrint.username;
    tdEmail.innerText = userPrint.email;
    tdRoles.innerText = userPrint.role;
    tdStatus.innerText = userPrint.status.value;


    //option 2
    $('#modalPrintUser').modal('show');
}

const printUserTableButton = () => {
    newTab = window.open();
    newTab.document.write(
        '<head><title>Print User</title>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">User Detail</h2>' +
        printUserTable.outerHTML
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
    refreshUserTable();

    //need to hide modal
    $('#modalPrintUser').modal('hide');
}

//create function for print User table
const printUserFullTable = () => {
    const newTab = window.open();
    newTab.document.write(
        '<head><title>Print User</title>' +
        '<script src="resources/js/jquery.js"></script>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">User Details</h2>' +
        tableUser.outerHTML +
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


//define function for password re type
const passwordRTValidator = () => {

    if (textPassword.value != "") {
        if (textPassword.value == textRTPassword.value) {
            textRTPassword.style.border = "2px solid green";
            textPassword.style.border = "2px solid green";
            user.password = textPassword.value;
        } else {
            textRTPassword.style.border = "2px solid red";
            textPassword.style.border = "2px solid red";
            user.password = null;
        }

    } else {
        alert("Please fill Password feild...!");
        textPassword.style.border = "2px solid red";
        textRTPassword.style.border = "2px solid red";
        user.password = null;

    }
}

//define function for check user form error
const checkUserFormError = () => {
    let errors = "";

    if (user.employee_id == null) {
        errors = errors + "Please Select Employee.! \n";
    }

    if (user.username == null) {
        errors = errors + "Please Enter User Name.! \n";
    }
    if (olduser == null) {
        if (user.password == null) {
            errors = errors + "Please Enter Password.! \n";
        }

        if (textRTPassword.value == "") {
            errors = errors + "Please enter Re-Type Password...! \n";
        }
    }

    if (user.email == null) {
        errors = errors + "Please Enter Email.! \n";
    }

    if (user.roles.length == 0) {
        errors = errors + "Please Select Roles...! \n"
    }

    if (user.status == null) {
        errors = errors + "Please enter status...! \n";
    }

    return errors;
}

//define function for submit user object
const buttonUserAdd = () => {
    console.log("Submit");
    console.log(user);

    //need to check form error
    let errors = checkUserFormError();

    if (errors == "") {
        //get user confirmation
        let userResponce = confirm("Are you sure to add following user \n" +
            "\n User Name : " + user.username +
            "\n Email :" + user.email +
            "\n Employee : " + user.employee_id.fullname
        );

        if (userResponce) {
            //call Post service
            let postServerResponce = ajaxRequestBody("/user", "POST", user);

            if (postServerResponce == "OK") {
                alert("Save Successfully...!");
                refreshUserTable();
                userForm.reset();
                refreshUserForm();
                //need to hide modal
                $('#modalUserAddForm').modal('hide');
            } else {
                alert("Form has errors..! \n" + postServerResponce);

            }
        }

        //call post service
    } else {
        alert("form has following errors...! \n" + errors);
    }
}

// define function for generate user email automatically
const generateUserEmail = () => {
    console.log(selectEmployee.value);
    console.log(JSON.parse(selectEmployee.value));

    textEmail.value = JSON.parse(selectEmployee.value).email; //set value
    user.email = textEmail.value;  // bind value
    textEmail.style.border = "2px solid green";
}

generateStatusByEmployee = () => {
    console.log(selectEmployee.value);
    console.log(JSON.parse(selectEmployee.value));

    // chkUserStatus.value == true = JSON.parse(selectEmployee.value).employeestatus_id.name == 'Working');
    if (chkUserStatus.value == 1) {
        JSON.parse(selectEmployee.value).employeestatus_id.name = "Working";
    } else {
        JSON.parse(selectEmployee.value).employeestatus_id.name = "Resign";
        JSON.parse(selectEmployee.value).employeestatus_id.name = "Deleted";
    }

    user.status = selectEmployeeStatus.value;
}
//create function for fill data into table

const fillDataIntoTable = (tableId, dataList, propertyList, editButtonFunction,
                           deleteButtonFunction, printButtonFunction, buttonVisibility = true, privilegeOb = null) => {

    //create variable for store table body
    const tableBody = tableId.children[1];
    tableBody.innerHTML = '';

    dataList.forEach((item, ind) => {
        const tr = document.createElement('tr');

        const tdIndex = document.createElement('td');
        tdIndex.innerHTML = parseInt(ind) + 1;
        tr.appendChild(tdIndex);

        for (const itemOb of propertyList) {
            const td = document.createElement('td');
            //td.innerHTML = item.number;

            if (itemOb.datatype == 'string') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerText = dataList[ind][itemOb.property];
                }
            }

            if (itemOb.datatype == 'amount') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerHTML = "<b>Rs.</b> " + parseFloat(dataList[ind][itemOb.property]).toFixed(2);
                }
            }

            if (itemOb.datatype == 'function') {
                td.innerHTML = itemOb.property(dataList[ind]);
            }

            if (itemOb.datatype == 'photoarray') {
                let img = document.createElement("img");
                img.style.width = "75px";
                img.style.height = "75px";
                if (dataList[ind][itemOb.property] == null) {
                    img.src = "resources/images/bg26.jpg";
                } else {
                    img.src = atob(dataList[ind][itemOb.property]);
                }
                td.appendChild(img);
            }

            tr.appendChild(td);

        }


        const tdButton = document.createElement('td');
        tdButton.className = 'text-center modify-button';

        const buttonEdit = document.createElement('button');
        buttonEdit.className = 'btn me-1 btn-warning';
        buttonEdit.innerHTML = '<i class="fa-solid fa-edit"> </i> Edit';

        buttonEdit.onclick = () => {
            console.log("Edit Event" + item.id);
            editButtonFunction(item, ind)
        }

        const buttonDelete = document.createElement('button');
        buttonDelete.className = 'btn me-1 btn-danger';
        buttonDelete.innerHTML = '<i class="fa-solid fa-trash"> </i> Delete';

        buttonDelete.onclick = () => {
            deleteButtonFunction(item, ind);
        }

        const buttonPrint = document.createElement('button');
        buttonPrint.className = 'btn ms-1 me-2 btn-info';
        buttonPrint.innerHTML = '<i class="fa-solid fa-eye"> </i> View';

        buttonPrint.onclick = () => {
            console.log("Print Event" + item.id);
            printButtonFunction(item, ind);
        }

        if (buttonVisibility) {

            if (privilegeOb != null && privilegeOb.update) {
                tdButton.appendChild(buttonEdit);
            }
            if (privilegeOb != null && privilegeOb.delete) {
                tdButton.appendChild(buttonDelete);
            }


            tdButton.appendChild(buttonPrint);
            tr.appendChild(tdButton);
        }

        tableBody.appendChild(tr);

    });
}


const fillDataIntoTablewithoutDelete = (tableId, dataList, propertyList, editButtonFunction,
                                        printButtonFunction, buttonVisibility = true, privilegeOb = null) => {

    //create variable for store table body
    const tableBody = tableId.children[1];
    tableBody.innerHTML = '';

    dataList.forEach((item, ind) => {
        const tr = document.createElement('tr');

        const tdIndex = document.createElement('td');
        tdIndex.innerHTML = parseInt(ind) + 1;
        tr.appendChild(tdIndex);

        for (const itemOb of propertyList) {
            const td = document.createElement('td');
            //td.innerHTML = item.number;

            if (itemOb.datatype == 'string') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerText = dataList[ind][itemOb.property];
                }
            }

            if (itemOb.datatype == 'amount') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerHTML = "<b>Rs.</b> " + parseFloat(dataList[ind][itemOb.property]).toFixed(2);
                }
            }

            if (itemOb.datatype == 'function') {
                td.innerHTML = itemOb.property(dataList[ind]);
            }

            if (itemOb.datatype == 'photoarray') {
                let img = document.createElement("img");
                img.style.width = "75px";
                img.style.height = "75px";
                if (dataList[ind][itemOb.property] == null) {
                    img.src = "resources/images/bg26.jpg";
                } else {
                    img.src = atob(dataList[ind][itemOb.property]);
                }
                td.appendChild(img);
            }

            tr.appendChild(td);

        }


        const tdButton = document.createElement('td');
        tdButton.className = 'text-center modify-button';

        const buttonEdit = document.createElement('button');
        buttonEdit.className = 'btn me-1 btn-warning';
        buttonEdit.innerHTML = '<i class="fa-solid fa-edit"> </i> Edit';

        buttonEdit.onclick = () => {
            console.log("Edit Event" + item.id);
            editButtonFunction(item, ind)
        }


        const buttonPrint = document.createElement('button');
        buttonPrint.className = 'btn ms-1 me-2 btn-info';
        buttonPrint.innerHTML = '<i class="fa-solid fa-eye"> </i> View';

        buttonPrint.onclick = () => {
            console.log("Print Event" + item.id);
            printButtonFunction(item, ind);
        }

        if (buttonVisibility) {

            if (privilegeOb != null && privilegeOb.update) {
                tdButton.appendChild(buttonEdit);
            }


            tdButton.appendChild(buttonPrint);
            tr.appendChild(tdButton);
        }

        tableBody.appendChild(tr);

    });
}


//create function for fill data into table

const fillDataIntoTablewithprint = (tableId, dataList, propertyList,
                                    printButtonFunction, buttonVisibility = true, privilegeOb = null) => {

    //create variable for store table body
    const tableBody = tableId.children[1];
    tableBody.innerHTML = '';

    dataList.forEach((item, ind) => {
        const tr = document.createElement('tr');

        const tdIndex = document.createElement('td');
        tdIndex.innerHTML = parseInt(ind) + 1;
        tr.appendChild(tdIndex);

        for (const itemOb of propertyList) {
            const td = document.createElement('td');
            //td.innerHTML = item.number;

            if (itemOb.datatype == 'string') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerText = dataList[ind][itemOb.property];
                }
            }

            if (itemOb.datatype == 'amount') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerHTML = "<b>Rs.</b> " + parseFloat(dataList[ind][itemOb.property]).toFixed(2);
                }
            }

            if (itemOb.datatype == 'function') {
                td.innerHTML = itemOb.property(dataList[ind]);
            }

            if (itemOb.datatype == 'photoarray') {
                let img = document.createElement("img");
                img.style.width = "75px";
                img.style.height = "75px";
                if (dataList[ind][itemOb.property] == null) {
                    img.src = "resources/images/bg26.jpg";
                } else {
                    img.src = atob(dataList[ind][itemOb.property]);
                }
                td.appendChild(img);
            }

            tr.appendChild(td);

        }


        const tdButton = document.createElement('td');
        tdButton.className = 'text-center modify-button';

        const buttonPrint = document.createElement('button');
        buttonPrint.className = 'btn ms-1 me-2 btn-info';
        buttonPrint.innerHTML = '<i class="fa-solid fa-eye"> </i> View';

        buttonPrint.onclick = () => {
            console.log("Print Event" + item.id);
            printButtonFunction(item, ind);
        }

        if (buttonVisibility) {

            tdButton.appendChild(buttonPrint);
            tr.appendChild(tdButton);
        }

        tableBody.appendChild(tr);

    });
}


const fillDataIntoTableWithEdit = (tableId, dataList, propertyList, editButtonFunction) => {


    //create variable for store table body
    const tableBody = tableId.children[1];
    tableBody.innerHTML = '';

    dataList.forEach((item, ind) => {
        const tr = document.createElement('tr');

        const tdIndex = document.createElement('td');
        tdIndex.innerHTML = parseInt(ind) + 1;
        tr.appendChild(tdIndex);

        for (const itemOb of propertyList) {
            const td = document.createElement('td');
            //td.innerHTML = item.number;

            if (itemOb.datatype == 'string') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerText = dataList[ind][itemOb.property];
                }
            }

            if (itemOb.datatype == 'amount') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerHTML = "<b>Rs.</b> " + parseFloat(dataList[ind][itemOb.property]).toFixed(2);
                }
            }

            if (itemOb.datatype == 'function') {
                td.innerHTML = itemOb.property(dataList[ind]);
            }

            if (itemOb.datatype == 'photoarray') {
                let img = document.createElement("img");
                img.style.width = "75px";
                img.style.height = "75px";
                if (dataList[ind][itemOb.property] == null) {
                    img.src = "resources/images/bg26.jpg";
                } else {
                    img.src = atob(dataList[ind][itemOb.property]);
                }
                td.appendChild(img);
            }

            tr.appendChild(td);

        }


        const tdButton = document.createElement('td');
        tdButton.className = 'text-center modify-button';

        const buttonEdit = document.createElement('button');
        buttonEdit.className = 'btn me-1 btn-info';
        buttonEdit.innerHTML = '<i class="fa-solid fa-edit"> </i> Edit';

        buttonEdit.onclick = () => {
            console.log("Edit Event" + item.id);
            editButtonFunction(item, ind)
        }
        tdButton.appendChild(buttonEdit);
        tr.appendChild(tdButton);
        tableBody.appendChild(tr);

    });
}


//inner table function
const fillDataIntoInnerTable = (tableId, dataList, propertyList,
                                deleteButtonFunction, buttonVisibility = true) => {

    //create variable for store table body
    const tableBody = tableId.children[1];
    tableBody.innerHTML = '';

    dataList.forEach((item, ind) => {
        const tr = document.createElement('tr');

        const tdIndex = document.createElement('td');
        tdIndex.innerHTML = parseInt(ind) + 1;
        tr.appendChild(tdIndex);

        for (const itemOb of propertyList) {
            const td = document.createElement('td');
            //td.innerHTML = item.number;

            if (itemOb.datatype == 'string') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerText = dataList[ind][itemOb.property];
                }
            }

            if (itemOb.datatype == 'amount') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerHTML = "<b>Rs.</b> " + parseFloat(dataList[ind][itemOb.property]).toFixed(2);
                }
            }

            if (itemOb.datatype == 'function') {
                td.innerHTML = itemOb.property(dataList[ind]);
            }

            tr.appendChild(td);

        }


        const tdButton = document.createElement('td');
        tdButton.className = 'text-center modify-button';

        const buttonDelete = document.createElement('button');
        buttonDelete.type = 'button';
        buttonDelete.className = 'btn me-1';
        buttonDelete.innerHTML = '<i class="fa-solid fa-trash">  </i>';

        buttonDelete.onclick = () => {
            deleteButtonFunction(item, ind);
        }


        tdButton.appendChild(buttonDelete);

        tr.appendChild(tdButton);


        tableBody.appendChild(tr);

    });
}


const fillDataIntoInnerTablePrint = (tableId, dataList, propertyList) => {

    //create variable for store table body
    const tableBody = tableId.children[1];
    tableBody.innerHTML = '';

    dataList.forEach((item, ind) => {
        const tr = document.createElement('tr');

        const tdIndex = document.createElement('td');
        tdIndex.innerHTML = parseInt(ind) + 1;
        tr.appendChild(tdIndex);

        for (const itemOb of propertyList) {
            const td = document.createElement('td');
            //td.innerHTML = item.number;

            if (itemOb.datatype == 'string') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerText = dataList[ind][itemOb.property];
                }
            }

            if (itemOb.datatype == 'amount') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerHTML = "<b>Rs.</b> " + parseFloat(dataList[ind][itemOb.property]).toFixed(2);
                }
            }

            if (itemOb.datatype == 'function') {
                td.innerHTML = itemOb.property(dataList[ind]);
            }

            tr.appendChild(td);

        }


        tableBody.appendChild(tr);

    });
}



//create function for fill data into table

const fillDataIntoReportTable = (tableId, dataList, propertyList) => {

//create variable for store table body
    const tableBody = tableId.children[1];
    tableBody.innerHTML = '';

    dataList.forEach((item, ind) => {
        const tr = document.createElement('tr');

        const tdIndex = document.createElement('td');
        tdIndex.innerHTML = parseInt(ind) + 1;
        tr.appendChild(tdIndex);

        for (const itemOb of propertyList) {
            const td = document.createElement('td');
            //td.innerHTML = item.number;

            if (itemOb.datatype == 'string') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerText = dataList[ind][itemOb.property];
                }
            }

            if (itemOb.datatype == 'amount') {
                if (dataList[ind][itemOb.property] == null) {
                    td.innerText = '-';
                } else {
                    td.innerHTML = "<b>Rs.</b> " + parseFloat(dataList[ind][itemOb.property]).toFixed(2);
                }
            }

            if (itemOb.datatype == 'function') {
                td.innerHTML = itemOb.property(dataList[ind]);
            }

            tr.appendChild(td);

        }


        tableBody.appendChild(tr);

    });
}


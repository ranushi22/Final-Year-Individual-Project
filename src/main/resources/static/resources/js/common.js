//set default color into element
// const resetIntoDefault=() => {
//
//     textUnitSize.style.border = '1px solid #dee2e6';
//     textName.style.border = '1px solid #dee2e6';
//     textPurchasePrice.style.border = '1px solid #dee2e6';
//     textNote.style.border = '1px solid #dee2e6';
//     textRop.style.border = '1px solid #dee2e6';
//     textRoq.style.border = '1px solid #dee2e6';
//
// }

function generateRandomHexColors(count) {
    const colors = [];
    for (let i=0; i<count; i++) {
        const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        colors.push(randomColor);
    }
    return colors;
}

const setDefault = (elements) => {
    element.forEach(element => {
        element.style.border = "1px solid #ced4da";
    })
}

//define function for ajax get request (GET)
const ajaxGetRequest = (url) => {
    let serverResponce;

    $.ajax(url, {
        async: false,
        dataType: 'json',
        success: function (data, status, ahr) {
            console.log("Success " + url + " " + status + " " + ahr);
            serverResponce = data;
        },
        error: function (ahr, status, errormsg) {
            console.log("Fail" + url + " " + errormsg + " " + status + " " + ahr);

            serverResponce = [];
        }


    });

    return serverResponce;
}

//define function for ajax request (POST, PUT, DELETE)

const ajaxRequestBody = (url, method, object) => {
    let serverResponce;

    $.ajax(url, {
        async: false,
        type: method,
        data: JSON.stringify(object),
        contentType: 'application/json',
        success: function (data, status, ahr) {
            console.log(url + "\n" + "Success " + status + " " + ahr);
            serverResponce = data;
        },
        error: function (ahr, status, errormsg) {
            console.log(url + "\n" + "Fail" + errormsg + " " + status + " " + ahr);

            serverResponce = errormsg;
        }

    });

    return serverResponce;

}

//define function for fill data into select element
const fillDataIntoSelect = (feildId, message, dataList, property, selectedValue) => {
    feildId.innerHTML = '';

    if (message != "") {
        let optionMessage = document.createElement('option');
        optionMessage.value = '';
        optionMessage.selected = 'selected';
        optionMessage.disabled = 'disabled';
        optionMessage.innerText = message;
        feildId.appendChild(optionMessage);
    }

    for (const ob of dataList) {
        let option = document.createElement('option');
        option.value = JSON.stringify(ob); //convert into JSON object to string
        option.innerText = ob[property];
        if (selectedValue == ob[property]) {
            option.selected = 'selected';
        }
        feildId.appendChild(option);

    }
}

//define function for fill data into select element
const fillDataIntoSelectTwo = (feildId, message, dataList, property, propertyTwo, selectedValue) => {
    feildId.innerHTML = '';

    if (message != "") {
        let optionMessage = document.createElement('option');
        optionMessage.value = '';
        optionMessage.selected = 'selected';
        optionMessage.disabled = 'disabled';
        optionMessage.innerText = message;
        feildId.appendChild(optionMessage);
    }

    for (const ob of dataList) {
        let option = document.createElement('option');
        option.value = JSON.stringify(ob); //convert into JSON string
        option.innerText = ob[property] + " - " + getDataFormObject(ob, propertyTwo);
        if (selectedValue == ob[property]) {
            option.selected = 'selected';
        }
        feildId.appendChild(option);

    }
}

const getDataFormObject = (objectData, propertyPath) => {

    value = (ob, path) => {
        let propertyPathList = path.split('.');
        if (propertyPathList.length > 1) {
            if (typeof ob[propertyPathList[0]] === 'object') {
                return value(ob[propertyPathList[0]], propertyPathList.splice(1).join('.'));
            }
        } else {
            return ob[propertyPathList[0]];
        }
    }
    return value(objectData, propertyPath);

}

const fillDataIntoDataList = (feildId, dataList, property, propertyTwo, selectedValue) => {
    feildId.innerHTML = '';

    for (const ob of dataList) {
        let option = document.createElement('option');
        option.value = ob[property] + " - " + ob[propertyTwo];
        feildId.appendChild(option);

    }
}
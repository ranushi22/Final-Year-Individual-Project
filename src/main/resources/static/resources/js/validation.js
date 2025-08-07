// create text feild validation function
const textFeildValidator = (feildId, pattern, object, property, oldobject) => {

    const feildValue = feildId.value;
    const regPattern = new RegExp(pattern);

    if (feildValue !== "") {
        if (regPattern.test(feildValue)) {
            // bind value into object property
            //console.log(window['employee']);
            window[object][property] = feildValue;

            if (window[oldobject] != null && window[object][property] != window[oldobject][property]) {
                feildId.style.border = '2px solid yellow';
            } else {
                feildId.style.border = '2px solid green';
            }
        } else {
            //need to bind null
            feildId.style.border = '1px solid red';
            window[object][property] = null;
        }


    } else {
        //need to bind null
        window[object][property] = null;
        if (feildId.required) {
            feildId.style.border = '1px solid red';
        } else {
            feildId.style.border = '1px solid #dee2e6';
        }
    }
}


//create select feild validation function

const selectFeildValidator = (feildId, pattern, object, property, oldobject) => {
    const feildValue = feildId.value;

    if (feildValue !== "") {
        //valid value
        //feildId.style.border = '2px solid green';
        //
        window[object][property] = feildValue;

        if (window[oldobject] != null && window[object][property] != window[oldobject][property]) {
            feildId.style.border = '2px solid yellow';
        } else {
            feildId.style.border = '2px solid green';
        }
    } else {
        window[object][property] = null;
        if (feildId.required) {
            feildId.style.border = '1px solid red';
        } else {
            feildId.style.border = '1px solid #dee2e6';
        }
    }
}

//create select feild validation function

const selectDFeildValidator = (feildId, pattern, object, property, oldobject) => {
    const feildValue = feildId.value;

    if (feildValue !== "") {
        //valid value
        //feildId.style.border = '2px solid green';
        //
        window[object][property] = JSON.parse(feildValue); //convert JS object

        if (window[oldobject] != null && window[object][property]['id'] != window[oldobject][property]['id']) {
            feildId.style.border = '2px solid yellow';
        } else {
            feildId.style.border = '2px solid green';
        }

    } else {
        window[object][property] = null;
        if (feildId.required) {
            feildId.style.border = '1px solid red';
        } else {
            feildId.style.border = '1px solid #dee2e6';
        }
    }
}

//create function for date feild validator
const dateFeildValidator = (feildId, pattern, object, property) => {
    const feildValue = feildId.value;
    const regPattern = new RegExp('^[0-9]{4}[-][0-9]{2}[-][0-9]{2}$');

    if (feildValue !== "") {
        if (regPattern.test(feildValue)) {
            feildId.style.border = '2px solid green';
            // bind value into object property
            //console.log(window['employee']);
            window[object][property] = feildValue
        } else {
            //need to bind null
            feildId.style.border = '1px solid red';
            window[object][property] = null;
        }


    } else {
        //need to bind null
        window[object][property] = null;
        if (feildId.required) {
            feildId.style.border = '1px solid red';
        } else {
            feildId.style.border = '1px solid #dee2e6';
        }
    }
}

//create function for radio feild validator
const radioValidator = (feildId, pattern, object, property, l1, l2) => {
    const feildValue = feildId.value;

    if (feildId.checked) {
        window[object][property] = feildValue;

    } else {
        window[object][property] = null;

    }
}

//create function for checkbox feild validator
const checkBoxValidator = (feildId, pattern, object, property, trueValue, falseValue, labelId,
                           labelTrueValue, labelFalseValue) => {


    if (feildId.checked) {
        window[object][property] = trueValue;
        labelId.innerText = labelTrueValue
    } else {
        window[object][property] = falseValue;
        labelId.innerText = labelFalseValue
    }
}


//datalist validator
const dataListValidator = (feildId, dataListName, object, property, oldobject, displayProperty, dispalyPropertyTwo) => {
    const feildValue = feildId.value;

    if (feildValue !== "") {
        let dataList = window[dataListName];
        let extIndex = -1;
        // let extIndex = dataList.map(data => data[displayProperty]).index(feildValue.split(" ")[0]);
        for (const index in dataList) {
            if (feildValue == dataList[index][displayProperty] + " " + dataList[index][dispalyPropertyTwo]) {
                extIndex = true;
                break;
            }
        }
        if (extIndex != -1) {
            window[object][property] = dataList[extIndex];

            if (window[oldobject] != null && window[object][property] != window[oldobject][property]) {
                feildId.style.border = '2px solid yellow';
            } else {
                feildId.style.border = '2px solid green';
            }
        } else {
            window[object][property] = null;
            feildId.style.border = '2px solid green';
        }

    } else {
        window[object][property] = null;
        if (feildId.required) {
            feildId.style.border = '1px solid red';
        } else {
            feildId.style.border = '1px solid #dee2e6';
        }
    }
}

//validation function for image
const validateFileFeild = (feildId, object, property, propertytwo, oldobject, priviId, nameFeildId) => {

    if (feildId.value != "") {
        //console.log(feildId.files);
        let file = feildId.files[0];
        nameFeildId.value = file['name'];
        window[object][propertytwo] = file['name'];

        let fileReader = new FileReader();

        fileReader.onload = function (e) {
            priviId.src = e.target.result;
            window[object][property] = btoa(e.target.result);
        }

        fileReader.readAsDataURL(file);
        return;
    }

    window[object][property] = trueValue;

}

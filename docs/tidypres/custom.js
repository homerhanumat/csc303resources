/***********************************************************
 *
 * Add table to tidypres page
 *
 ***********************************************************/

function fillTable(table, data) {

    var names = Object.keys(data);
    var innerMaterial = "";
    var headRow = "<tr>";
    names.forEach(function (name) {
        headRow += "<th>" + name + "</th>";
    });
    headRow += "</tr>";
    innerMaterial = headRow;

    var nrows = data[names[0]].length;

    var _loop = function _loop(j) {
        var row = "<tr>";
        names.forEach(function (name) {
            row += "<td>" + data[name][j] + "</td>";
        });
        row += "</tr>";
        innerMaterial += row;
    };

    for (var j = 0; j < nrows; j++) {
        _loop(j);
    }
    table.innerHTML = `<table class="table table-hover table-bordered">${innerMaterial}<table>`;
}

function recentTaylors() {

    var url = "/data/RecentTaylors.json";

    // define the callback:
    function callback(response, error) {
        if (response !== null) {
            processData(response);
        } else {
            console.log(error);
        }
    }

    // handling the response text
    function processData(json) {
        var taylors = JSON.parse(json);
        var table = document.querySelector("#recent-taylors-table");
        var quoteText = document.createElement("p");
        fillTable(table, taylors);
    }

    //set it up
    var req = new XMLHttpRequest();
    req.open("GET", url, true);
    // timeout after 30 seconds:
    req.timeout = 30000;
    req.ontimeout = function () {
        console.log("Request timed out.");
    };

    // handle response to request:
    req.addEventListener("load", function () {
        if (req.status < 400) {
            callback(req.responseText);
        } else {
            callback(null, new Error(req.status + ":  " + req.statusText));
        }
    });

    // if we never get off the ground:
    req.addEventListener("error", function () {
        callback(null, new Error("Network error"));
    });

    // Now send it:
    req.send();
}

window.addEventListener('load', recentTaylors);
document.getElementById("addButton").addEventListener("click", function () {

    const newElement = document.getElementById("element").value.trim(); 

    if (newElement != "") {

        document.getElementById("taskList").innerHTML += "<li>" + newElement + "</li>";
        document.getElementById("element").value = "";
    }

});
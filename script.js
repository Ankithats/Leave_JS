// Get elements

let name = document.querySelector("#name");
let date = document.querySelector("#date");
let days = document.querySelector("#days");
let reason = document.querySelector("#reason");

let apply = document.querySelector("#apply");

let details = document.querySelector("#details");

let approve = document.querySelector("#approve");
let reject = document.querySelector("#reject");

let status = document.querySelector("#status");


// Apply Leave button

apply.addEventListener("click", function() {

    details.textContent =
        "Employee: " + name.value +
        " | Date: " + date.value +
        " | Days: " + days.value +
        " | Reason: " + reason.value;

});


// Approve button

approve.addEventListener("click", function() {

    status.textContent = "Leave Approved";
    status.style.color = "green";

    alert("Leave Approved!");

});


// Reject button

reject.addEventListener("click", function() {

    status.textContent = "Leave Rejected";
    status.style.color = "red";

    alert("Leave Rejected!");

});
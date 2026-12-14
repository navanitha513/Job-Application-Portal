var jobs = [
    {
        title: "Frontend Developer",
        company: "ABC Technologies",
        location: "Chennai",
        type: "Full Time",
        salary: "₹20,000 - ₹30,000",
        category: "IT"
    },
    {
        title: "Data Analyst",
        company: "XYZ Solutions",
        location: "Bangalore",
        type: "Full Time",
        salary: "₹25,000 - ₹35,000",
        category: "IT"
    },
    {
        title: "Python Developer",
        company: "Tech Solutions",
        location: "Salem",
        type: "Full Time",
        salary: "₹25,000 - ₹35,000",
        category: "IT"
    },
    {
        title: "Web Designer",
        company: "Creative Studio",
        location: "Chennai",
        type: "Part Time",
        salary: "₹18,000 - ₹28,000",
        category: "Design"
    },
    {
        title: "Graphic Designer",
        company: "Design World",
        location: "Coimbatore",
        type: "Part Time",
        salary: "₹15,000 - ₹20,000",
        category: "Design"
    },
    {
        title: "Marketing Executive",
        company: "Bright Media",
        location: "Madurai",
        type: "Full Time",
        salary: "₹18,000 - ₹25,000",
        category: "Marketing"
    },
    {
        title: "Digital Marketer",
        company: "Smart Ads",
        location: "Chennai",
        type: "Full Time",
        salary: "₹15,000 - ₹22,000",
        category: "Marketing"
    },
    {
        title: "Finance Assistant",
        company: "Global Finance",
        location: "Bangalore",
        type: "Full Time",
        salary: "₹20,000 - ₹26,000",
        category: "Finance"
    }
];
var jobList = document.getElementById("jobList");
var searchInput = document.getElementById("searchInput");
var categoryFilter = document.getElementById("categoryFilter");          //getting html elements

var appSections = document.querySelectorAll("section#application");
var formSection = appSections[0];
var tableSection = appSections[1];

var jobsSection = document.getElementById("jobs");
var detailsSection = document.getElementById("jobDetails");
var confirmationSection = document.getElementById("confirmation");

function showPage(page) {
    jobsSection.style.display = "none";
    detailsSection.style.display = "none";
    formSection.style.display = "none";
    confirmationSection.style.display = "none";
    tableSection.style.display = "none";
    if (page == "jobs") {
        jobsSection.style.display = "block";
        detailsSection.style.display = "block";
    }
    if (page == "form") {
        formSection.style.display = "block";
    }
    if (page == "applications") {
        confirmationSection.style.display = "block";
        tableSection.style.display = "block";
    }
}
function displayJobs() {
    jobList.innerHTML = "";
    var search = searchInput.value.toLowerCase();
    var category = categoryFilter.value;
    var count = 0;
    for (var i = 0; i < jobs.length; i++) {
        if (
            (jobs[i].title.toLowerCase().includes(search) ||
            jobs[i].company.toLowerCase().includes(search)) &&
            (category == "All" || jobs[i].category == category)
        ) {

            jobList.innerHTML +=
                "<div class='job-card'>" +
                "<h3>" + jobs[i].title + "</h3>" +
                "<p>" + jobs[i].company + "</p>" +
                "<button onclick='showDetails(" + i + ")'>View Details</button>" +
                "</div>";
            count++;
        }
    }
    if (count == 0) {
        document.getElementById("noJobs").innerHTML = "No Jobs Found";
    } else {
        document.getElementById("noJobs").innerHTML = "";
    }
}
function showDetails(i) {
    var job = jobs[i];
    document.getElementById("detailsText").innerHTML =
        "Job: " + job.title +
        "<br>Company: " + job.company +
        "<br>Location: " + job.location +
        "<br>Type: " + job.type +
        "<br>Salary: " + job.salary +
        "<br>Category: " + job.category;
    document.getElementById("jobSelect").value = i;
    showPage("jobs");
    document.getElementById("applyJobButton").style.display = "block";
    document.getElementById("jobDetails").scrollIntoView();
}
var applyButton = document.createElement("button");
applyButton.id = "applyJobButton";
applyButton.innerHTML = "Apply Now";
applyButton.style.display = "none";
detailsSection.appendChild(applyButton);
applyButton.addEventListener("click", function() {
    showPage("form");
});
var jobSelect = document.getElementById("jobSelect");
jobSelect.innerHTML = "<option value=''>Select a job</option>";
for (var i = 0; i < jobs.length; i++) {
    jobSelect.innerHTML +=
        "<option value='" + i + "'>" +
        jobs[i].title +
        "</option>";
}
searchInput.addEventListener("input", displayJobs);
categoryFilter.addEventListener("change", displayJobs);
var applications =
    JSON.parse(localStorage.getItem("applications")) || [];
function displayApplications() {
    var list = document.getElementById("applicationList");
    list.innerHTML = "";
    for (var i = 0; i < applications.length; i++) {
        list.innerHTML +=
            "<tr>" +
            "<td>" + (i + 1) + "</td>" +
            "<td>" + applications[i].name + "</td>" +
            "<td>" + applications[i].email + "</td>" +
            "<td>" + applications[i].job + "</td>" +
            "<td><button onclick='deleteApplication(" + i + ")'>Delete</button></td>" +
            "</tr>";
    }
}
function deleteApplication(i) {
    applications.splice(i, 1);
    localStorage.setItem("applications", JSON.stringify(applications));
    displayApplications();
}
document.getElementById("applicationForm").addEventListener("submit", function(event) {
    event.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var job = jobSelect.value;
    var qualification = document.getElementById("qualification").value.trim();
    var cover = document.getElementById("coverNote").value.trim();
    var valid = true;
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";
    document.getElementById("jobError").innerHTML = "";
    document.getElementById("qualificationError").innerHTML = "";
    document.getElementById("coverError").innerHTML = "";
    if (name == "") {
        document.getElementById("nameError").innerHTML = "Enter your name";
        valid = false;
    }
    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Enter valid email";
        valid = false;
    }
    if (!/^[0-9]{10}$/.test(phone)) {
        document.getElementById("phoneError").innerHTML = "Enter 10 digit number";
        valid = false;
    }
    if (job == "") {
        document.getElementById("jobError").innerHTML = "Select a job";
        valid = false;
    }
    if (qualification == "") {
        document.getElementById("qualificationError").innerHTML = "Enter qualification";
        valid = false;
    }
    if (cover == "") {
        document.getElementById("coverError").innerHTML = "Enter cover note";
        valid = false;
    }
    if (valid == false) {
        return;
    }
    var application = {
        name: name,
        email: email,
        phone: phone,
        job: jobs[job].title,
        qualification: qualification,
        cover: cover
    };
    applications.push(application);
    localStorage.setItem("applications", JSON.stringify(applications));
    document.getElementById("confirmationText").innerHTML =
        "Thank you, " + name +
        "! Your application for " + jobs[job].title +
        " has been submitted successfully.";
    displayApplications();
    showPage("applications");
});
var navLinks = document.querySelectorAll("nav a");
navLinks[0].addEventListener("click", function(event) {
    event.preventDefault();
    showPage("jobs");
});
navLinks[1].addEventListener("click", function(event) {
    event.preventDefault();
    showPage("form");
});
navLinks[2].addEventListener("click", function(event) {
    event.preventDefault();
    displayApplications();
    showPage("applications");
});
showPage("jobs");
displayJobs();
displayApplications();
document.getElementById("awarenessForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let today = new Date().toLocaleDateString();

    document.getElementById("certName").innerText = name;
    document.getElementById("date").innerText = today;

    document.getElementById("formSection").style.display = "none";
    document.getElementById("certificateSection").style.display = "block";
});
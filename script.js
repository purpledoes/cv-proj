function showunit(unitid) {
    let units = document.querySelectorAll('.units');

    units.forEach(function(uni){
        uni.style.display = "none";
    });
    document.getElementById(unitid).style.display = "block";
}
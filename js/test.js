
function showHide() {
    var eleShow = document.getElementsByClassName("select-qt");
    alert("I am in :)");
    if (eleShow.style.display === "block") {
        for(let i = 0; i<eleShow.length; i++){
            eleShow[i] = "none";
        }
    }
    else {
        alert("Not working!");
    }
}
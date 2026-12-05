const editButtons = document.getElementsByClassName("childEdit");
const saveButtons = document.getElementsByClassName("childSave");

//function edit Child

// show save edits button
for (const editButton of editButtons) {
    editButton.addEventListener("click", (e)=> {
        //console.log(e.target.closest("article").dataset.childId)
        for (const inputEl of e.target.closest("article").querySelectorAll("input") ){
            inputEl.removeAttribute('readonly');
        }
        //Hide edit child button
        e.target.classList.add("visually-hidden")
        e.target.closest("article").querySelector(".childSave").classList.remove("visually-hidden")
    });
    
}

//function save edits Child
//hide edit child button 
//show save edits button
// send information to the database : controller - put 

//console.log(e.target.closest("article").dataset.childId)
// for (const saveButton of saveButtons) {
//     saveButton.addEventListener("click", (e)=> {

//     })
// }

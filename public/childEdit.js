const editButtons = document.getElementsByClassName("childEdit");


//function edit Child
//Hide edit child button
// show save edits button

for (const editButton of editButtons) {
    editButton.addEventListener("click", (e)=> {
        console.log(e.target.closest("article").dataset.childId)
        e.target.closest("article").querySelectorAll("input")
        for (const inputEl of e.target.closest("article").querySelectorAll("input") ){
            inputEl.removeAttribute('readonly');
        }
        //call parent article
        //for all input fields remove the readonly attribute
    });
    
}

//function save edits Child
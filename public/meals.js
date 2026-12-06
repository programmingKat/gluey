const editButtons = Array.from(document.getElementsByClassName("edit-buttons"));
const deleteButtons = Array.from(document.getElementsByClassName("delete-buttons"));

deleteButtons.forEach((deleteButton)=>{
    deleteButton.addEventListener("click", (e)=>{
        const deletedMealId = e.currentTarget.dataset.mealId
        console.log(deletedMealId)
        console.log(e.target)
        fetch("/meals", {
            headers: {"Content-Type": "application/json"},
            method: "delete", 
            body: JSON.stringify({deletedMealId})
        }).then((data) => data.json()).then(data => {
            deleteButton.parentElement.parentElement.remove()
        })
    })
})
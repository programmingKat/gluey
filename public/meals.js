const editButtons = Array.from(document.getElementsByClassName("edit-buttons"));
const deleteButtons = Array.from(document.getElementsByClassName("delete-buttons"));
const approveButtons = Array.from(document.getElementsByClassName("approval-buttons"))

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

editButtons.forEach((editButton)=>{
    editButton.addEventListener("click", (e)=>{
        const approvalMealId = e.currentTarget.dataset.mealId
        console.log(approvalMealId)
        console.log(e.target)
        fetch("/meals", {
            headers: {"Content-Type": "application/json"},
            method: "put", 
            body: JSON.stringify({approvalMealId})
        }).then((data) => data.json()).then(data => {
            editButton.parentElement.parentElement.remove()
        })
    })
})

approveButtons.forEach((approveButton)=>{
    approveButton.addEventListener("click", (e)=>{
        const approvalMealId = e.currentTarget.dataset.mealId
        console.log(approvalMealId)
        console.log(e.target)
        fetch("/mealsApproval", {
            headers: {"Content-Type": "application/json"},
            method: "put", 
            body: JSON.stringify({approvalMealId})
        }).then((data) => data.json()).then(data => {
            approveButton.parentElement.parentElement.remove()
        })
    })
})


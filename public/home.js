let chart 

document.querySelector(".dropdown-menu").addEventListener("click", (e) => {
    const item = e.target.closest(".dropdown-item")
    if (!item) return;
    document.getElementById("childViewLink").href = `/child?id=${item.dataset.id}`;
    const selectedValue = item?.dataset.value ?? item.textContent.trim();
    document.querySelector(".dropdown-toggle").textContent = item.textContent.trim()
    if (chart) chart.destroy()
    createChart(selectedValue)
})

function createChart(selectedChild) {
    console.log(selectedChild)
    const ctx = document.getElementById('weightChart');
    const currentChild = childrenData.find(i=> i.nickname == selectedChild)
    const values = currentChild.weight.map(i=>i.weight)
    const labels = currentChild.weight.map(i=>i.date)
    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Weight in Kg',
                data: values,
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}    



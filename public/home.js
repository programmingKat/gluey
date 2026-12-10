let weightChart, heightChart, moodChart, carbChart

function selectChild(e) {
    const item = e.target.closest(".dropdown-item")
    if (!item) return;
    document.getElementById("childViewLink").href = `/child?id=${item.dataset.id}`;
    const selectedValue = item?.dataset.value ?? item.textContent.trim();
    document.querySelector(".dropdown-toggle").textContent = item.textContent.trim()
    if (heightChart) heightChart.destroy()
    if (weightChart) weightChart.destroy();
    if (moodChart) moodChart.destroy();
    if (carbChart) carbChart.destroy();
    createWeightChart(selectedValue);
    createHeightChart(selectedValue);
    createMoodChart(selectedValue);
    createCarbChart(selectedValue);
}

document.querySelector(".dropdown-menu").addEventListener("click", selectChild)
selectChild({ target: document.querySelector(".dropdown-item") })
//seperate out later
//createLineChart
//function createLineChart(selectedChild, chartSelector){
//}
//drawWeightChart

function createWeightChart(selectedChild) {
    //console.log(selectedChild)
    const ctx = document.getElementById('weightChart');
    const currentChild = childrenData.find(i => i.nickname == selectedChild)
    console.log("hi", currentChild)
    const values = currentChild.weight.map(i => i.weight)
    const labels = currentChild.weight.map(i => i.date)
    weightChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Weight in Kg',
                data: values,
                borderWidth: 1,
                fill: false,
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1,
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


function createHeightChart(selectedChild) {
    //console.log(selectedChild)
    const ctx = document.getElementById('heightChart');
    const currentChild = childrenData.find(i => i.nickname == selectedChild)
    const values = currentChild.height.map(i => i.height)
    const labels = currentChild.height.map(i => i.date)
    heightChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Height in m',
                data: values,
                borderWidth: 1,
                fill: false,
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1,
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

function createMoodChart(selectedChild) {
    const ctx = document.getElementById('moodChart');
    const currentChild = childrenData.find(i => i.nickname == selectedChild)
    const counts = moodCounts[currentChild._id] ?? {}

    const hasData = Object.keys(counts).length > 0
    toggleEmpty('mood', hasData)
    if (!hasData) return
    const labels = Object.keys(counts)
    const values = Object.values(counts)

    const data = {
        labels: labels,
        datasets: [{
            label: 'Child Moods',
            data: values,
            backgroundColor: [
                'rgb(255, 99, 132)',
                'rgb(54, 162, 235)',
                'rgb(255, 205, 86)'
            ],
            hoverOffset: 4
        }]
    };

    const config = {
        type: 'doughnut',
        data: data,
    };
    moodChart = new Chart(ctx, { ...config },
    )
}

function createCarbChart(selectedChild) {
    const ctx = document.getElementById('carbChart');
    const currentChild = childrenData.find(i => i.nickname == selectedChild)
    const currentCarbs = carbsByChild[currentChild._id]

    //const counts = moodCounts[currentChild._id] ?? {}
    //const values = Object.values(counts)
    const mealCarbs = currentCarbs.mealCarbs
    const snackCarbs = currentCarbs.snackCarbs
    const hasData = [...mealCarbs, ...snackCarbs].some(n => n > 0)
    toggleEmpty('carb', hasData)
    if (!hasData) return
    const labels = currentCarbs.labels
    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Meals',
                data: mealCarbs,
                backgroundColor: 'rgb(75, 192, 192)',
            },
            {
                label: 'Snacks',
                data: snackCarbs,
                backgroundColor: 'rgb(165, 75, 192)',
            },
        ]
    };

    const config = {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            scales: {
                x: {
                    stacked: true,
                },
                y: {
                    stacked: true
                }
            }
        }
    };
    carbChart = new Chart(ctx, { ...config },
    )
}
// 
function toggleEmpty(name, hasData) {
    document.getElementById(`${name}Empty`).classList.toggle('d-none', hasData)
    document.getElementById(`${name}Chart`).classList.toggle('d-none', !hasData)
}
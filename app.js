let student =[
    {name: "Favour", age:"20", course:"Web Dev"},
    {name: "Chinwendu", age:"22", course:"UI/UX"},
    {name: "Prisca", age:"19", course:"CyberSecurity"},
    {name: "JoJo", age:"20", course:"AI"},
    {name: "Clement", age:"25", course:"Data analytics"},
];

function renderStudents(array){
    const container = document.getElementById("container");
    container.innerHTML = "";

    for(let i= 0;  i< array.length; i++){
        let card = document.createElement("div");

        card.innerHTML =
        `<h3>${array[i].name}</h3>
        <p><strong> age:</strong> ${array[i].age}</p>
        <p><strong> Course:</strong>${array[i].course}</p>
        `;

        container.appendChild(card);
    }

    if (array.length ===0){
        container.innerHTML = '<p>No students Match Your Search.</p>';
    }

}

function handleSearch(){
    let searchTerm = document.getElementById("searchInput").value.toLowerCase();

    let filtered = student.filter(function(student){
        return student.name.toLowerCase().includes(searchTerm);
    });
    renderStudents(filtered);
}

// renderStudents(student);
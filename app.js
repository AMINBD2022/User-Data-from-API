
let url = "https://jsonplaceholder.typicode.com/users";
fetch(url)
.then((res) => res.json())
.then((date) => {
    user(date);
    
})

//     {
//     "id": 7,
//     "name": "Kurtis Weissnat",
//     "username": "Elwyn.Skiles",
//     "email": "Telly.Hoeger@billy.biz",
//     "address": {
//         "street": "Rex Trail",
//         "suite": "Suite 280",
//         "city": "Howemouth",
//         "zipcode": "58804-1099",
//         "geo": {
//             "lat": "24.8918",
//             "lng": "21.8984"
//         }
//     },
//     "phone": "210.067.6132",
//     "website": "elvis.io",
//     "company": {
//         "name": "Johns Group",
//         "catchPhrase": "Configurable multimedia task-force",
//         "bs": "generate enterprise e-tailers"
//     }
// }

let user = userInfo => {
    for (let user of userInfo){
        let container = document.getElementById("post-container");
        let div = document.createElement("div");
        div.innerHTML = `
        <div class="box w-auto border-2 p-5 rounded-3xl shadow-lg hover:scale-101 transition-all border-gray-100 h-full">


            <h2 class="name text-xl font-bold"> <span>Name : </span>${user.name}</h2>
            <p><span class="font-bold">UserName : </span>${user.username}</p>
            <p><span class="font-bold">Email : </span>${user.email}</p>
            <p><span class="font-bold">Address : </span>${user.address.city}</p>
            <p><span class="font-bold">Phone : </span>${user.phone}</p>
            <p><span class="font-bold">Website : </span> ${user.website}</p>
            <p><span class="font-bold">company : </span>${user.company.name}</p>


        </div>
        `
        container.appendChild(div);
    }
}
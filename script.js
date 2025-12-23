let contact = [];

const box1 = document.querySelector(".box1");
const box2 = document.querySelector(".box2");
const addContact = document.getElementById("add");
const back = document.getElementById("back");
const savebutton = document.getElementById("save");
const contactlist = document.getElementById("contactlist");
const image = document.getElementById("file");
const chooseSelect = document.getElementById("choose");
let editingIndex = null;


addContact.addEventListener("click", function () {
    box1.style.display = "none";
    box2.style.display = "block";
})

function clearForm() {
    document.getElementById("firstname").value = "";
    document.getElementById("lastname").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phonenumber").value = "";
}

back.addEventListener("click", function () {
    box1.style.display = "block";
    box2.style.display = "none"
    clearForm()
})


// save button function

savebutton.addEventListener("click", function () {
    const firstname = document.getElementById("firstname").value.trim();
    const lastname = document.getElementById("lastname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phonenumber").value.trim();


    if (firstname === "" || phone === "" || email === "") {
        alert("Fill required fields");
        return;
    }

    if (phone.length !== 10) {
        alert("Please enter valid phone number");
        return;
    }

    const contactData = {
        firstname,
        lastname,
        email,
        phone
    };

    if (editingIndex !== null) {
        // Edit existing contact
        contact[editingIndex] = contactData;
        editingIndex = null;
        alert("Contact updated successfully!");
    }
    else {
        // Add new contact
        contact.push(contactData);
        alert("Contact saved successfully!");
    }

    clearForm();
    box1.style.display = "block";
    box2.style.display = "none";
    showcontact();

});


//Display Contact

function showcontact() {
    contact.sort((a, b) => a.firstname.toLowerCase().localeCompare(b.firstname.toLowerCase()));
    contactlist.innerHTML = "";
    contact.forEach((s, index) => {
        const div = document.createElement("div");
        const div1 = document.createElement("div");
        div1.classList.add("newbox");
        div.style.paddingBlock = "10px";
        div.style.cursor = "pointer";
        div.innerHTML = `
            <strong>${s.firstname} ${s.lastname}</strong><br>
        `;
        div1.innerHTML = `${s.phone}<br>
            ${s.email}
            <button class="editcontact" onclick="editcont(${index})"><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="deletecontact"><i class="fa-solid fa-trash"></i></button>`;
        contactlist.appendChild(div);
        contactlist.appendChild(div1)

        let deleteButton = div1.querySelector(".deletecontact");
        deleteButton.addEventListener("click", function () {
            let confirmDelete = confirm("Do you want to delete " + s.firstname + " " + s.lastname + "?");
            if (confirmDelete) {
                contact.splice(index, 1);
                showcontact();
            }
        });
        let x=0;
        div.addEventListener("click", () => {
            if(x==0)
            {
                div1.style.display = "block"
                x=1
            }
            else{
                div1.style.display="none"
                x=0
            }
        });
    })
};




//edit contacts

function editcont(index) {
    const c = contact[index];
    document.getElementById("firstname").value = c.firstname;
    document.getElementById("lastname").value = c.lastname;
    document.getElementById("email").value = c.email;
    document.getElementById("phonenumber").value = c.phone;

    box1.style.display = "none";
    box2.style.display = "block";

    editingIndex = index;
}


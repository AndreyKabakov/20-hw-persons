const persons = []
const id = document.getElementById('id');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const birthDate = document.getElementById('birthDate');
const addPerson = document.getElementById('add');
const result=document.getElementById('result');
const stats = document.getElementById('stats');

const today = new Date().toISOString().split('T')[0];
birthDate.max = today;
birthDate.min = '1930-01-01';
addPerson.onclick = function () {
    if (
        !id.value.trim() ||
        !firstName.value.trim() ||
        !lastName.value.trim() ||
        !birthDate.value
    ) {
        alert("All fields are required");
    }
    else if (persons.findIndex(p => p.id === id.value) >= 0) {
        alert(`Person with id = ${id.value} exists`);
    } else {
        const person = new Person(id.value.trim(), firstName.value.trim(), lastName.value.trim(), birthDate.value);
        persons.push(person);
        const li = createInfoElement(person.toString(), 'li');
        const buttonDel = createButtonDel(() => {
            const index = persons.findIndex((p) => p.id === person.id);
            persons.splice(index, 1);
            showStats();
        });
        li.append(buttonDel);
        result.append(li);
        showStats();
    }
    id.value = firstName.value = lastName.value = birthDate.value = '';
}

function showStats() {
    const divStats = document.createElement('div')
    if (persons.length) {
        const ages = persons.map(p=>p.age());
        let age = persons.reduce((accum, p) => accum + p.age(), 0) / persons.length;
        const h3avg = createInfoElement(`Average age: ${age.toFixed(1)}`, 'h3');
        const h3min = createInfoElement(`Minimal age: ${Math.min(...ages)}`, 'h3');
        const h3max = createInfoElement(`Maximal age: ${Math.max(...ages)}`, 'h3');
        const total = createInfoElement(`Total persons ${persons.length}`, 'h3')
        divStats.append(total, h3avg, h3min, h3max)

    }
    if (stats.firstElementChild.nextElementSibling) {
        stats.replaceChild(divStats, stats.firstElementChild.nextElementSibling);
    } else {
        stats.appendChild(divStats);
    }
}

function Person(id, firstName, lastName, birthDate) {

    this.id = id
    this.firstName = firstName
    this.lastName = lastName
    this.birthDate = new Date(birthDate)
    this.age = function() {
        if (isNaN(this.birthDate)) return 0;
        const ageDiffMs = (new Date()) - this.birthDate;
        const ageDate = new Date(ageDiffMs);
        return ageDate.getUTCFullYear() - 1970;
    }

    this.toString = function() {
        return `ID: ${this.id}, ${this.firstName}  ${this.lastName}, age: ${this.age()}`
    }
}
class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName;
    this.lastName = _lastName;
    this.age = _age;
    this.location = _location;
  }
  ConfrontaEta(AltroUtente) {
    if (this.age > AltroUtente.age) {
      return `${this.firstName} is older than ${AltroUtente.firstName}`;
    } else if (this.age < AltroUtente.age) {
      return `${this.firstName} is younger than ${AltroUtente.firstName}`;
    } else {
      return `${this.firstName} and ${AltroUtente.firstName} are the same age`;
    }
  }
}

const newPerson = new User("Sergio", "Moschini", 23, "Turin");
const newPerson1 = new User("Marco", "Polo", 30, "Milan");

console.log(newPerson.ConfrontaEta(newPerson1));

class Pet {
  constructor(petName, ownerName, species, breed) {
    this.petName = petName;
    this.ownerName = ownerName;
    this.species = species;
    this.breed = breed;
  }

  hasSameOwner(otherPet) {
    return this.ownerName === otherPet.ownerName;
  }
}

const pets = [];
const form = document.getElementById("quest");
const List = document.getElementById("List");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const petName = document.getElementById("pet").value;
  const ownerName = document.getElementById("owner").value;
  const species = document.getElementById("species").value;
  const breed = document.getElementById("breed").value;

  const newPet = new Pet(petName, ownerName, species, breed);
  pets.push(newPet);
  if (pets.length > 1) {
    const petNew = pets[pets.length - 1];
    const petOld = pets[pets.length - 2];

    if (petNew.hasSameOwner(petOld)) {
      console.log("These animals share the same owner");
    } else {
      console.log("these animals have a different owner");
    }
  }

  displayPets();
  form.reset();
});

function displayPets() {
  List.innerHTML = "";

  pets.forEach((pet, index) => {
    const li = document.createElement("li");
    li.textContent = `${pet.petName} (${pet.species}, ${pet.breed}) - Padrone: ${pet.ownerName}`;
    List.appendChild(li);
  });
}

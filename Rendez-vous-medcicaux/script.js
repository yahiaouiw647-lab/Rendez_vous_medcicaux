var spicialitesJSON = '[{"id":1, "nom":"Médecin généraliste"}, {"id": 2, "nom": "Dentiste"}, {"id": 3, "nom": "Cardiologue"}, {"id": 4, "nom": "Dermatologue"}, {"id": 5, "nom": "Ophtalmologue"}]';

var spicialitesArray = JSON.parse(spicialitesJSON);

const selectElement = document.getElementById('spicialite');

spicialitesArray.forEach(item => {
    let option = document.createElement('option');
    option.value = item.nom;
    option.textContent = item.nom;
    selectElement.appendChild(option);
});

class ReendezVous {
    constructor(nom, telephone, specialite ,date){
        this.nom = nom;
        this.telephone = telephone;
        this.specialite = specialite;
        this.date = date;
    }
    estValide(){
        if(!this.nom ||!this.telephone ||!this.specialite ||!this.date){
            alert("Tous les champs doivent éter remplis.");
            return false;
        }
        if(this.telephone < 8){
            alert("Le numéro de téléphone doit contenir au moins 8 chiffres.");
            return false;
        }
        let today = new Date().setHours(0, 0, 0, 0);
        let inputDate = new Date(this.date).setHours(0, 0, 0, 0);
        if(inputDate < today){
            alert("La date doit être égale ou postérieure à aujourd'hui.");
            return false;
        }
        return true;
    }
    toHTML(index){
        return `<tr>
            <td>${this.nom}</td>
            <td>${this.telephone}</td>
            <td>${this.specialite}</td>
            <td>${this.date}</td>
            <td><button onclick="supprimer(${index})" class="btn-del">Supprimer</button></td>
        </tr>`;
    }
}

let rendezVousList = []
document.getElementById('btnAjouter').onclick = function (){
    const nom = document.getElementById('idNomC').value;
    const tel = document.getElementById('idNum').value;
    const spec = document.getElementById('spicialite').value;
    const date = document.getElementById('idDate').value;

    const newRV = new ReendezVous(nom, tel, spec, date);
    if(newRV.estValide()){
        rendezVousList.push(newRV);
        affichierTableau();
        document.querySelector('.rvForm').reset()
    }
};
function affichierTableau(){
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = "";
    rendezVousList.forEach((rv , index)=>{
        tableBody.innerHTML += rv.toHTML(index);
    })
};

function supprimer(index){
    if(confirm("Voulez-vous vraiment supprimer ce rendez-vous ?")) {
        rendezVousList.splice(index, 1); 
        affichierTableau(); 
    }
}

function rechercher(){
    const searchVal = document.getElementById('idSearch').value.toLowerCase();
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = "";
    rendezVousList.forEach((rv, index)=>{
        if(rv.nom.toLowerCase().includes(searchVal) || rv.specialite.toLowerCase().includes(searchVal)){
            tableBody.innerHTML += rv.toHTML(index);
        }
    });

}
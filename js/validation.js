import { afficherplanet } from "./inventory.js"
import { rtidmodi,resetidmodi } from "./inventory.js"


const form = document.querySelector('#form')
const name = document.querySelector('#nom')
const scientifique = document.querySelector('#scientifique')
const catigory = document.querySelector('#catigory')
const exposition = document.querySelector('#exposition')
const quantity = document.querySelector('#quantite')
const prix = document.querySelector('#prix')
const image = document.querySelector('#image')
const modal = document.querySelector('#modal')
const btnsave = document.querySelector('#save-plant')
const textmodifie = document.querySelector('#text-form')

export function validation(plantes) {
    form.addEventListener('submit', (e) => {
        btnsave.textContent = "Enregistrement"
        textmodifie.textContent = "Ajouter une plante"
        const nom = name.value.trim()
        const scientifiqu = scientifique.value.trim()
        const quantite = quantity.value.trim()
        const catigori = catigory.value.trim()
        const expo = exposition.value.trim()
        const price = prix.value.trim()
        const imag = image.value.trim()
        e.preventDefault()
        if (!nom || !scientifiqu || !catigori || !quantite || !price || !expo) {
            alert("Veuillez remplir tous les champs obligatoires")
            return
        }
        if (!/^[A-Za-zÀ-ÿ' -]{2,20}$/.test(nom)) {
            alert('"Nom invalide')
            return
        }
        if (!/^[A-Za-zÀ-ÿ' -]{2,60}$/.test(scientifiqu)) {
            alert("scientifique invalide")
            return
        }
        if (!/^[A-Za-zÀ-ÿ' -]{2,20}$/.test(expo)) {
            alert('exposition invalide')
            return
        }
        if (!/^(0|[1-9]\d{0,3})$/.test(quantite)) {
            alert('quantité invalide')
            return
        }
        if (!/^[1-9]{1,6}(.\d{1,2})?$/.test(price)) {
            alert('prix invalide')
            return
        }
        
        let plant = {
            id: rtidmodi()||"plat-" + Date.now(),
            name: nom,
            scientificName: scientifiqu,
            category: catigori,
            exposition: expo,
            watering: "Non renseigne",
            quantity: Number(quantite),
            price: Number(price),
            image: imag
        }
        ajouterplantes(plantes,plant)
        form.reset()
        modal.classList.add('hidden')
        


    })
    

}
export function ajouterplantes(plantes, planet) {

    let idr = rtidmodi();

    if (idr !== null) {

        let index = plantes.findIndex((e) => {
            return e.id === idr;
        });

        if (index !== -1) {
            plantes[index] = planet;
            alert("le planet modifier avec succes")
        }

    } else {
        plantes.push(planet);
        alert("le planet ajouter avec succes")
    }

    afficherplanet(plantes);
    resetidmodi();
    

}


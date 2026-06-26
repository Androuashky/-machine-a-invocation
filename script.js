const formulaire = document.getElementById('form')
const invoquer = document.getElementById('invoc')
const appar = document.getElementById('apparition')
const invoquerbis = document.getElementById('invocbis')
const message = document.getElementById('message')
const logo = document.getElementById('logo')

invoquer.addEventListener('click', ()=> {
    event.preventDefault() 

    const prenom = document.getElementById('prenom').value
    const creature = document.getElementById('creature').value

    logo.textContent= (creature)
    message.textContent= (`${prenom}, ${creature} a entendu ton appel et te suivra tout le Bloc 1 !`)
    afficher(appar)
})

invoquerbis.addEventListener('click', () => {
    event.preventDefault() 
    document.getElementById('prenom').value = ''
    document.getElementById('creature').selectedIndex = 0
    afficher(formulaire)
})


const afficher = (ecran) => {
    formulaire.classList.add('cache')
    appar.classList.add('cache')
    ecran.classList.remove('cache')
}



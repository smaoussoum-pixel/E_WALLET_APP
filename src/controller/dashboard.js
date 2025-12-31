const user=JSON.parse(sessionStorage.getItem("currentuser"));

const welcome_message=document.getElementById("welcome_message");
welcome_message.textContent="Bonjour "+ user.nom;
import {  finduserBynumcompte } from "../model/data.js";
const balance=document.getElementById("balance");
balance.textContent=user.compte.solde+" "+user.compte.devise;
let dest=null;
function remplir(use){
    const tbody=document.getElementById("recents");
    for (let i=0;i<use.transaction.length;i++){
    const newrow=tbody.insertRow();
    const datecell=newrow.insertCell(0);
    const descriptioncell=newrow.insertCell(1);
    const typecell=newrow.insertCell(2);
    
    const amountcell=newrow.insertCell(3);
    datecell.textContent=use.transaction[i].date;
    descriptioncell.textContent=use.transaction[i].name;
    typecell.textContent=use.transaction[i].type;
    amountcell.textContent=use.transaction[i].amount;}
}
remplir(user);
const btnlogout=document.getElementById("logout");
btnlogout.onclick=function(){
    sessionStorage.clear();
    window.location.href="/src/view/index.html";
}

const choix =document.getElementById("choix");
choix.addEventListener("click",()=>{
    if(choix.value=="entrés"){
        
        const tbody=document.getElementById("recents");
        tbody.innerHTML="";
    for (let i=0;i<user.transaction.length;i++){
        if(user.transaction[i].type=="+"){
    const newrow=tbody.insertRow();
    const datecell=newrow.insertCell(0);
    const descriptioncell=newrow.insertCell(1);
    const typecell=newrow.insertCell(2);
    
    const amountcell=newrow.insertCell(3);
    datecell.textContent=user.transaction[i].date;
    descriptioncell.textContent=user.transaction[i].name;
    typecell.textContent=user.transaction[i].type;
    amountcell.textContent=user.transaction[i].amount;}}
}
    
    else if(choix.value=="sorties"){
        
         const tbody=document.getElementById("recents");
         tbody.innerHTML="";
    for (let i=0;i<user.transaction.length;i++){
        if(user.transaction[i].type=="-"){
    const newrow=tbody.insertRow();
    const datecell=newrow.insertCell(0);
    const descriptioncell=newrow.insertCell(1);
    const typecell=newrow.insertCell(2);
    
    const amountcell=newrow.insertCell(3);
    datecell.textContent=user.transaction[i].date;
    descriptioncell.textContent=user.transaction[i].name;
    typecell.textContent=user.transaction[i].type;
    amountcell.textContent=user.transaction[i].amount;}}
    }else if (choix.value=="Toutes"){
        const tbody=document.getElementById("recents");
        tbody.innerHTML="";
    for (let i=0;i<user.transaction.length;i++){
        
    const newrow=tbody.insertRow();
    const datecell=newrow.insertCell(0);
    const descriptioncell=newrow.insertCell(1);
    const typecell=newrow.insertCell(2);
    
    const amountcell=newrow.insertCell(3);
    datecell.textContent=user.transaction[i].date;
    descriptioncell.textContent=user.transaction[i].name;
    typecell.textContent=user.transaction[i].type;
    amountcell.textContent=user.transaction[i].amount;}}
    
       
    
})
const btntransefrer=document.getElementById("transferer");
const transferersection=document.getElementById("transferersection");
btntransefrer.addEventListener("click",()=>{
    
transferersection.style.display="block";});

const inputnamedestination=document.getElementById("name");
const inputnumcomptedestination=document.getElementById("numcompte");
const inputmontant=document.getElementById("Montant");
const btnvalide=document.getElementById("valide");
valide.addEventListener("click",()=>{
    
const nom=inputnamedestination.value;
const num=inputnumcomptedestination.value;
const Montant=parseInt(inputmontant.value);
console.log(Montant+10);
dest=finduserBynumcompte(nom,num);
 console.log(dest);
 let somme=dest.compte.solde;
if(dest && Montant>0 && user.compte.solde>=Montant){
    let nouveautrscdest={
      type: "+",
      name: "virement",
      date: "24/12/2025",
      amount: Montant
    }
    let nouveautrscexp={
        type:"-",
        name:"virement",
        date:"24/12/2025",
        amount:Montant,
    }
    dest.compte.solde+=Montant;
    

}
})


function payer(montant, motif) {
    return new Promise((resolve, reject) => {
        console.log("Traitement du paiement en cours...");
        setTimeout(() => {
            
            if (isNaN(montant) || montant <= 0) {
                reject("Erreur : Le montant doit être un nombre positif.");
            } 
            else if (user.compte.solde < montant) {
                reject("Erreur : Solde insuffisant pour effectuer ce paiement.");
            } 
            else {
                resolve({
                    montant: montant,
                    motif: motif,
                });
            }
        }, 2000); 
    });
}

function payer(montant){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(!montant || montant <= 0){
                reject("Montant invalide");
            }
            else if(user.balance < montant){
                reject("Solde insuffisant");
            }
            else{
                resolve("Paiement effectué avec succès");
            }
        }, 1000);
    });
}

function payer(montant){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(!montant || montant <= 0){
                reject("Montant invalide");
            }
            else if(user.balance < montant){
                reject("Solde insuffisant");
            }
            else{
                resolve("Paiement effectué avec succès");
            }
        }, 1000);
    });
}

function payer(montant){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(!montant || montant <= 0){
                reject("Montant invalide");
            }
            else if(user.balance < montant){
                reject("Solde insuffisant");
            }
            else{
                resolve("Paiement effectué avec succès");
            }
        }, 1000);
    });
}

payer(montant)
            .then(message => {
                user.balance -= montant;

                user.transactions.push({
                    type: "-",
                    title: "Paiement",
                    date: new Date().toLocaleString(),
                    amount: montant
                });
                balance.textContent = user.balance + " DH";
                afficherTransactions(user.transactions);
                resultmessage.textContent = message;
                resultmessage.style.color = "green";
            })
            .catch(error => {
                resultmessage.textContent = error;
                resultmessage.style.color = "red";
             });
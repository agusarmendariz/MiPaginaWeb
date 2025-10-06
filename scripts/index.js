class Activity{
    constructor(id,title,description,imgUrl){
        this.id=id;
        this.title= title;
        this.description= description;
        this.imgUrl=imgUrl
    }
}

class Repository{
    constructor(){
        this.activities=[];
    }
    getAllActivities (){
        return this.activities;
    }
    createActivity(title,description,imgUrl){
        const id= this.activities.length + 1;
        const actividad=new Activity(id,title,description,imgUrl)
        this.activities.push(actividad)

    }
  
    deleteActivity(id){
        this.activities=this.activities.filter(activity=>activity.id !==id)
    }
}
 const repository=new Repository()

 const activityCard=(activity)=>{

    const {title,description,imgUrl}=activity

    const cardContainer= document.createElement('div')
    const titleElement = document.createElement('h3');
    const imageElement = document.createElement('img')
    const descriptionElement = document.createElement('p');
    const deleteButton = document.createElement('deleteButton');
   

    titleElement.innerHTML= title
    imageElement.src=imgUrl
    descriptionElement.innerHTML= description
    deleteButton.innerHTML = 'x';

    cardContainer.classList.add('cardContainer')
    titleElement.classList.add('titleElement')
    imageElement.classList.add('imageElement')
    descriptionElement.classList.add('descriptionElement')
    deleteButton.classList.add('deleteButton')
    

    cardContainer.appendChild(titleElement);
    cardContainer.appendChild(imageElement);
    cardContainer.appendChild(descriptionElement);
    cardContainer.appendChild(deleteButton)
    
    const deleteCard= ()=>{
        cardContainer.remove();
        repository.deleteActivity(activity.id)
    }
   deleteButton.addEventListener('click', deleteCard);
    
    

    return cardContainer

 }

 const mapActivities =()=>{

const container = document.getElementById('container')

    container.innerHTML=""
    const cardsActivities=repository.getAllActivities()

    const activitiesElements = cardsActivities.map(item=>(activityCard(item)))

    activitiesElements.forEach(item=>{
        
        container.appendChild(item)
       
    })
  

 }
;
const handler =(e)=>{
    e.preventDefault();
    
    const title = document.getElementById("title").value
    const description = document.getElementById("description").value
    const imgUrl = document.getElementById("imgUrl").value

    if(!title|| !description || !imgUrl){
        alert('Debes completar todos los campos')
        return
    }

document.getElementById("title").value= "";
document.getElementById("description").value="";
document.getElementById("imgUrl").value="";




repository.createActivity(title,description,imgUrl)




return mapActivities()
}

const button = document.getElementById('buttonAdd')

button.addEventListener('click',handler)




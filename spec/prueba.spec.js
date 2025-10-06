// describe("demo", function () {
//   it("Este test debe pasar siempre", function () {
//     expect(4 + 2).toBe(6);
//   });
// });
const {Activity,Repository}= require("../scripts/models")

let repository

describe('Repository', ()=>{

    const activity={
        title:'Actividad 1',
        description:'Descripcion act 1',
        imgUrl:'http://www.google.com'
    }

    beforeEach(()=>{
        repository= new Repository()
    })

    it('repository es una instancia de Repository',()=>{
        expect(repository).toBeInstanceOf(Repository)
    })

    it('Debe ser una clase',()=>{
        expect(typeof Repository.prototype.constructor).toBe('function')
    })

    it('Debe tener el método getAllactivities',()=>{
        expect(repository.getAllActivities).toBeDefined()
        expect(typeof repository.getAllActivities).toBe('function')
        expect(repository.getAllActivities()).toEqual([])
        expect(repository.getAllActivities()).toBeInstanceOf(Array)

    })

    it('Debe tener el método createActivity',()=>{
        expect(repository.createActivity).toBeDefined()
        expect(typeof repository.createActivity).toBe('function')
    })

    it('Debe tener el método deleteActivity',()=>{
        expect(repository.deleteActivity).toBeDefined()
        expect(typeof repository.deleteActivity).toBe('function')
    })
    it('testing método createActivity',() =>{
      
        repository.createActivity(activity.title,activity.description,activity)
        expect(repository.getAllActivities().length).toBe(1)
        expect(repository.getAllActivities()[0].id).toBe(1)
        expect(repository.getAllActivities()[0].title).toBe(activity.title)
        expect(repository.getAllActivities()[0].description).toBe(activity.description)
        
    })
    it('testing método deleteActivity',()=>{
        
        repository.createActivity(activity.title,activity.description,activity.imgUrl)
        expect(repository.getAllActivities().length).toBe(1)

        const id= repository.getAllActivities()[0].id
        repository.deleteActivity(id)
        expect(repository.getAllActivities().length).toBe(0)
    })
})


let activity

describe('Activity',()=>{
    beforeEach(()=>{
        activity= new Activity()
    })

    it('activity es una instancia de Activity',()=>{
        expect(activity).toBeInstanceOf(Activity)
    })
    it('Debe ser una clase',()=>{
        expect(typeof Activity.prototype.constructor).toBe('function')
    })
})
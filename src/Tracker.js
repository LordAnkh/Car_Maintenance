import logo from './logo.svg';
import './App.css';
import  NavigationBar  from './router.js';
function informationcenter(){






}

class Car {
    constructor(name,year,make,model,price){
    this.name=name;
    this.year=year;
    this.make=make;
    this.model=model;
    this.price=price
    this.modules=[];
    }
    PushModule(name,link,status){
        const newmodule= Module(name,link,status)
        this.modules.push(newmodule)
    }
    DeleteModule(Position){
        this.modules= this.modules.slice(1,Position)
    }
}
class Module{
    constructor(name,link,price,status){
    this.name=name
    this.link=link
    this.status=status
    this.submodules=[]
    this.price=price
    }
    PushsubModule(name,link,price,status){
        const newmodule= Module(name,link,price,status)
        this.submodules.push(newmodule)
    }
    statusupdate(status){
    this.status=status
    }
    DeleteSubModule(Position){
       
        this.submodules= this.submodules.slice(1,Position)
    }
    

}



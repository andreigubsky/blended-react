interface Container<T> {
    items: T[];
    addItem(item: T): void;
    getItem(index: number): T;
  }

//   interface Container {
//     items: number[];
//     addItem: (item: number)=>  void;
//     getItem: (index: number)=> number;
//   }

const numberContainer:Container<number> = {
    items:[1,2,3,4],
    addItem(item){
        this.items.push(item)
    },
    getItem(index: number){
        return this.items[index]
    }
   
};

const stringContainer:Container<string> = {
    items:["Mark","Anna"],
    addItem(item){
        this.items.push(item)
    },
    getItem(index: number){
        return this.items[index]
    }
}


interface User{
    id: string;
    name: string
}
const objContainer:Container<User> = {
    items:[{id:"1", name:"Anna"}],
    addItem(item){
        this.items.push(item)
    },
    getItem(index: number){
        return this.items[index]
    }
}




function getLastElement<T>(items: T[]):Container<T>{
    
    return items[...items];
}


getLastElement<number>(numberContainer.items)
getLastElement<string>(stringContainer.items)
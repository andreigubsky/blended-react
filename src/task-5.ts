

type CreateUserFunction = (user:User) => {
    name: string, 
    age: number,
    isAdmin: boolean 
};


const createUser:CreateUserFunction = ({name, age}) =>{
    return {
      name,
      age,
      isAdmin: false
    };
  }


  interface NewUser {
    name: string,
    age: number
  }
  
  interface User extends NewUser {
    isAdmin: boolean
}

  function createUser2({name, age}:NewUser):User {
    return {
      name,
      age,
      isAdmin: false
    };
  }
  
  // createUser({ name: "Alice", age: 30 });
  
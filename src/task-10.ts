const users:string[] = ["Mark", "Jacob", "Alice"];


function toUserObjects(users:string[]){
    const newArr: { id: number; name: string }[] = [];
    users.forEach(function(user, index) {
        newArr.push({id:index+1, name: user})
      });
    return newArr;
}

function toUserObjects2(users: string[]) {
    return users.map((user, index) => ({
        id: index + 1,
        name: user
    }));
}
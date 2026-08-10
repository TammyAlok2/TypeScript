let response : any = "41"

// Type Assertion 
let numbericLengthNumber : number = (response as string ).length

type Book = {
    name:string
}

let bookString = '{"name":"who moved my cheese"}'

let bookObject = JSON.parse(bookString) as Book

console.log(numbericLengthNumber)

console.log(response)

const inputElement = document.getElementById('username') as HTMLInputElement
 
//   *******************************       Diiference BTW Unknown and Any       *************************************

let value : any 

value = 'chai'
value = [1,2,3]
value = 2.5

value.toUpperCase()

let newValue : unknown
 newValue = 'chai' 
 newValue = [1,2,3]
 newValue= 2.5

 if(typeof newValue === 'string'){
 newValue.toUpperCase()
 }


// ***************************************         Handling Try & Catch            ***************************************************************
try {
    
} catch (error) {
    if (error instanceof Error){
        console.log(error.message)
    }
    console.log("Error",error)
} 



const data:unknown = 'chai code '
const strData :string = data as string


// *************************************************          NEVER                ****************************************************
type Role = "admin" | "user" | "superadmin"

function redirectBasedOnRole(role:Role):void {
   if(role === 'admin'){
    console.log('Redirecting to admin dashboard');
    return 
   }
   if(role === 'user'){
    console.log("Redirecting to user dashboard")
    return 
   }

   role
}

function neverReturn ():never {
    while(true){
    }
}
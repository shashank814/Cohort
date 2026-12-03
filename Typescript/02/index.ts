/**
 * Functions -> can be used to define reusable blocks of code
 */

type SUM = (a: number, b: number) => number

const sum: SUM = (a, b) => { return a + b}
sum(2, 3)

type User = {
    name: string,
    age: number,
    email: string
}

function createUser(user: User): string {
    return `Hello ${user.name}`
}

function getUserInfo(user: User): void {
    console.log(`Hello ${user.name}`)
}

function greet(user: User): never {
    throw new Error(`Hello ${user.name}`)
}


/**
 * Function Optional Parameters
 */

function greetUser(name: string, age?: number): void {
    console.log(`Hello ${name}`)
    if(age !== undefined) {
        if(age > 18) {
            console.log(`Your are an adult.`)
        } else {
            console.log(`Your are not an adult.`)
        }
    } 
}

greetUser("alice")


/**
 * Function Default Parameters
 */

function greetUserWithDefault(name: string, age: number = 18): void {
    console.log(`Hello ${name}, your age is ${age}`)
}

greetUserWithDefault("bob")


/**
 * Function Rest Parameters
 */

function sumAll(...numbers: number[]) {
    return numbers.reduce((acc, curr) => acc + curr, 0)
}

console.log(sumAll(1,2,3,4))


/**
 * Union Types -> can be used to define a variable that can hold multiple types
 */

type Passcode = string | number

function logPasscode(passcode: Passcode) {

    if(typeof passcode === "string") 
        console.log(passcode.toUpperCase())
    else 
        console.log(passcode)
}


/**
 * Union of literal types
 */

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | 23

let method : HttpMethod
method = "GET"
method = "POST"
method = "PUT"
method = "DELETE"
method = 23


type User1 = {
    readonly _id: string,
    name: string,
    email: string,
    age: number
}

type FetchData = 
    { status: 200, user: User1} |
    { status: 401, error: string}

    function getUserData(): FetchData {
        return {
            status: 401,
            error: "Unauthorized"
        }
    }


/**
 * Narrowing
 */

type Admin = {
    name: string,
    deleteAll: () => void
}

type TeamLead = {
    name: string,
    manageTeam: () => void
}

type RegularUser = {
    name: string
}

function performAction(user: Admin | TeamLead | RegularUser): void {
    if("deleteAll" in user) {
        user.deleteAll()
    } else if ("manageTeam" in user) {
        user.manageTeam()
    } else {
        console.log(`Hello, ${user.name}`);
    }
} 
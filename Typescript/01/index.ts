/**
 *  Inference -> automatically determines the type of a    variable
 */
let a = 10;
let b = "hello";
let c = true;

a = 20;  // valid


/**
 * Annotation -> manually specifying the type of a variable 
 */

let d: number = 10;
let e: string = "hello";
let f: boolean = true;

e = "raj";   // valid 


/**
 * Arrays ->
 */

let names = ["raj", "alice", "bob"]  // array of strings
let items: Array<string | number> = ["raj", 10, "alice"] 
items.push(20)

let items2: string[] | number[];
items2 = ["apple", "orange"];
items2 = [1, 2, 3, 4];
// items2 = ["apple", 2];  // invalid because it is not a single type array


/**
 * Tuples -> fixed length array with specific types of index values
 */

let locations: [number, number] = [40.124, -10.343];
let user: [string, number] = ["raj", 20]


/**
 * Empty Array -> can be used to store any type of data
 */

let x = ['string', 10]
let y: string[][];
y = [
    ["one", "two"],
    ["three", "four"]
]


/**
 * Readonly Array -> cannot be modified after initialization
 */

let fruits: readonly string[] = ["apple", "banana", "orange"];
// b.push("grape")    // invalid


/**
 * Object Types -> can be used to define the shape of an object
 */

let user1: {
    name: string,
    age: number,
    email: string
}

user1 = {
    name: "raj",
    age: 20,
    email: "raj@example.com"
}


/**
 * Optional Properties -> can be used to define properties that may or may not be present in an object 
 */

let user2: {
    name?: string,
    age?: number,
    email: string
}

user2 = {
    name: "alice",
    age: 25,
    email: "alice@example.com"
}

if(user2.name)
console.log(user2.name?.toUpperCase())


/***
 * Type Aliases -> can be used to create a new name for a type
 */

type User = {
    readonly _id: string,
    name: string,
    age: number,
    email: string
}

let user3: User 
user3 = {
    _id: "123",
    name: "bob",
    age: 30,
    email: "bob@example.com"
}
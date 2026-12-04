/**
 * Interfaces
 */

interface User {
    readonly _id: string,
    name: string,
    email: string,
    hashPassword: string
}

interface User {
    age: number
}

let user: User = {
    _id: "123",
    name: "raj",
    email: "raj",
    hashPassword: "hfbnr",
    age: 20
}

interface Admin extends User {
    _id: "123",
    name: "raj",
    email: "gdbbsj",
    hashPassword: "hfbnr",
    age: 20
}


/**
 * Unknown
 */

let data: unknown = JSON.parse('{"status": "ok"}')

if(typeof data == "object" && data !== null && "status" in data)
    data.status
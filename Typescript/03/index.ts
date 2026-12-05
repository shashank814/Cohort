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
    role: "admin",
    permission: string[]
}


/**
 * Unknown
 */

let data: unknown = JSON.parse('{"status": "ok"}')

if(typeof data == "object" && data !== null && "status" in data)
    data.status


/**
 * Pick
 */

interface User1 {
    readonly _id: string,
    name: string,
    email: string,
    hashPassword: string
}

type UserRequestBody = Pick<User1, "email" | "name" | "_id">

/** Omit */
type UserResponse = Omit<User1, "hashPassword">

/** Partial */
type updateUser = Partial<User>

/** ReadOnlyUser */
type ReadOnlyUser = Readonly<User>

/** Required */
type RequiredUser = Required<User>
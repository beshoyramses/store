import { hashSync } from 'bcrypt-ts-edge';


export const sampleData = {
    users: [
        {
        password: hashSync('hello', 10 ),
        role: 'admin',
        name: 'Alice',
        email: "beshoyramses@gmail.com"
        },
    ]
}
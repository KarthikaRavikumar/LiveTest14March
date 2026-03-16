/* Write a JavaScript function that receives two arrays: one with names and one with roles. Return a new 
array of user objects in the format `{ username, email, role }`. The username should be lowercase with spaces 
replaced by underscores, and the email should use the domain `@playwrightbatch.com`.
*/

function createUserEmails(names, role) {
    username = names.toLowerCase().replace(/\s+/g, '_');
    email = `${username}@playwrightbatch.com`;
    return { username, email, role };
}

const names = ["John Doe", "Jane Smith", "Bob Johnson"];
const roles = ["admin", "user", "guest"];

const users = names.map((name, index) => createUserEmails(name, roles[index]));
console.log(users);


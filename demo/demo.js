import Resolver from "../dist";

const sftpResolver = new Resolver("default", "ftp", true);

console.log(`Adding new alias with following code snippet: \n sftpResolver.alias.set("my-server-hostname@v1", "v1.myftpserver.net"); \n`);
sftpResolver.alias.set("my-server-hostname@v1", "v1.myftpserver.net");
console.log(`Listing aliases with following code snippet: console.log(sftpResolver.alias.list()); \n\n`);
console.log(sftpResolver.alias.list());

console.log("Attempting to resolve an FTP Server URI\n");
console.log(sftpResolver.resolve("my-server-hostname@v1", "/documents/passport.pdf", true), "\n\n");


const httpsRes = new Resolver("default", "http", true);

console.log("Attempting to resolve an HTTPS URI for jsonplaceholder.typicode.com/users/7 \n");
console.log(httpsRes.resolve("mockjson@typicode", "/users/7", true));

console.log("\nAttempting to resolve an HTTP URI for jsonplaceholder.typicode.com/users/7 by toggling the security \n");
httpsRes.toggleSecurity(false);
console.log(httpsRes.resolve("mockjson@typicode", "/users/7", true));
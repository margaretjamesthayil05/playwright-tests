const { test,expect } = require('@playwright/test');
//request fixture is used to make API calls
test('@api Get Request-Fetch Users', async ({request})=>{
    const response = await request.get("https://jsonplaceholder.typicode.com/users");
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
});
test('@api Post Request-Create User', async ({request})=>{
    const response = await request.post("https://jsonplaceholder.typicode.com/users",{
        data:{
            name: "John Doe",
            email: "JohnDoe@gmail.com"
        }    
    });
    expect(response.status()).toBe(201);//201 status code for resource created
    const responseBody = await response.json();
    expect(responseBody.name).toBe("John Doe");
   // expect(responseBody.email).toBe("JohnDoe@gmail.com");
});
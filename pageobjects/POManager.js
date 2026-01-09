const Cart = require("./Cart");
const Dashboard = require("./Dashboard");
const Login = require("./Login");
const Summary = require("./Summary");
const UserDetails = require("./userDetails");

class POManager{
    constructor(page){
        this.page=page;
        this.login=new Login(page);
        this.dashboard=new Dashboard(page);
        this.cart=new Cart(page);
        this.userDetails=new UserDetails(page);
        this.summary=new Summary(page);
    }
    getLogin(){
        return this.login;
    }
    getDashboard(){
        return this.dashboard;
    }
    getCart(){
        return this.cart;
    }
    getUserDetails(){
        return this.userDetails;
    }
    getSummary(){
        return this.summary;
    } 
}
module.exports=POManager;
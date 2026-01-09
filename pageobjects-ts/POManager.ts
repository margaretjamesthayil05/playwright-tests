import type { Page } from '@playwright/test';
import {Cart} from './Cart';
import {Dashboard} from './Dashboard';
import {Login} from './Login';
import {Summary} from './Summary';
import {UserDetails} from './UserDetails';

export default class POManager {
    private page: Page;
    private login: Login;
    private dashboard: Dashboard;
    private cart: Cart;
    private userDetails: UserDetails;
    private summary: Summary;

    constructor(page: Page) {
        this.page = page;
        this.login = new Login(page);
        this.dashboard = new Dashboard(page);
        this.cart = new Cart(page);
        this.userDetails = new UserDetails(page);
        this.summary = new Summary(page);
    }

    getLogin(): Login {
        return this.login;
    }
    getDashboard(): Dashboard {
        return this.dashboard;
    }
    getCart(): Cart {
        return this.cart;
    }
    getUserDetails(): UserDetails {
        return this.userDetails;
    }
    getSummary(): Summary {
        return this.summary;
    }
}
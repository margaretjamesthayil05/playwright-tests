Feature:Ecommerce Validation
@regression
Scenario: Placing Order for a product on the ecommerce website
Given Enter the username "standard_user" and password "secret_sauce" for login and click the login button
When The product "Sauce Labs Backpack" is selected and Add to Cart button is clicked
Then The selected product is added to the Cart and then we click the checkout button
When I enter the shipping information with firstname, lastname and postal code and click on the continue button
Then I can see the order summary with Sauce Lab Backpack
When I click on the finish button
Then I should see the order confirmation message THANK YOU FOR YOUR ORDER
@validation
Scenario Outline: Placing Order
Given Login to ecommerce application with "<username>" as username and "<password>" as password
Then Verify Error message is displayed

Examples:
|username       |password      |
|standarduser   |secret_sauce  |
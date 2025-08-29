# Software Quality Assurance (SQA) Notes



## Table of Contents

1. [Basics of Software Testing](#basics-of-software-testing)  
2. [Types of Testing](#types-of-testing)  
3. [Test Cases](#test-cases)  
4. [Test Execution & Reporting](#test-execution--reporting)  
5. [Defects](#defects)  
6. [Testing Tools](#testing-tools)  
   - [Jest](#jest)  
   - [Postman](#postman)  

---

## Basics of Software Testing

**Software Testing:**  
The process of checking a software application to make sure it works as expected and meets requirements. It helps find bugs before release.  

**Example:** Testing a login page to ensure users can log in with correct credentials.  

**Goals:**
- Verify software meets requirements.  
- Find bugs early.  
- Ensure quality and reliability.  

---

## Types of Testing

1. **Manual Testing:**  
Testing done manually without automation tools.  
**Example:** Checking each field of a registration form by hand.  

2. **Automation Testing:**  
Testing done with scripts or tools to save time.  
**Example:** Using Jest to run automated unit tests.  

3. **Unit Testing:**  
Testing individual components or functions alone.  
**Example:** Checking if a `sum(a, b)` function returns correct results.  

4. **Integration Testing:**  
Testing multiple components together to check interaction.  
**Example:** Testing login API with database integration.  

5. **System Testing:**  
Testing the whole system to verify requirements.  

6. **Acceptance Testing:**  
Checking if the software meets business requirements and is ready for use.  

7. **Sanity Testing:**  
Quick checks after minor changes to ensure parts of the app work.  

8. **Smoke Testing:**  
Initial testing to make sure main features work.  

9. **Regression Testing:**  
Checking that new changes didn’t break existing features.  

---

## Test Cases

**Definition:**  
A **test case** is a set of steps or conditions to check if software works correctly.  

**Parts of a Test Case:**
- Test Case ID  
- Description  
- Pre-conditions  
- Test Steps  
- Expected Result  
- Actual Result  
- Status (Pass/Fail)  

**Example:**
| Test Case ID | Description             | Steps                       | Expected Result       | Status |
|--------------|------------------------|----------------------------|---------------------|--------|
| TC001        | Test Login Functionality | Enter valid username/password | User logs in successfully | Pass |

---

## Test Execution & Reporting

**Test Execution:**  
Running test cases to check software behavior.  

**Example:** Running Jest unit tests or manually testing a form.  

**Reporting:**  
Recording results, bugs, and observations.  
- Can use Excel, Google Sheets, or tools like Jira/TestRail.  

**Metrics:**
- Pass rate  
- Fail rate  
- Defect density  

---

## Defects

**Definition:**  
A **defect** (or bug) is a problem in software that causes it to behave incorrectly or unexpectedly.  

**Priority vs Severity:**
- **Priority:** How soon it should be fixed.  
- **Severity:** How serious the impact is.  

**Example:**  
- Login button not working = High severity, High priority  
- Typo on About page = Low severity, Low priority  

---

## Testing Tools

### Jest
**Definition:**  
Jest is a JavaScript testing framework for unit and integration testing.  

**Example:**
```javascript
// sum.js
function sum(a, b) {
  return a + b;
}
module.exports = sum;

// sum.test.js
const sum = require('./sum');

test('adds 2 + 3 to equal 5', () => {
  expect(sum(2, 3)).toBe(5);
});


//

Postman

Definition:
Postman is a tool to test APIs by sending requests and checking responses.

Example:

Send GET request: https://jsonplaceholder.typicode.com/posts/1

Response:
{
  "userId": 1,
  "id": 1,
  "title": "Sample Title",
  "body": "Sample body text"
}
Use Cases:

Testing APIs without writing code.

Automating API tests with collections.

Inspecting request headers, body, and responses.


          /** ------------- **/
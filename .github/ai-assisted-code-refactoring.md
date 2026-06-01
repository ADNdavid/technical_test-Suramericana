# Exercise 4: AI-Assisted Code Refactoring

## Original Code

```javascript
function getUser(d){ return
fetch("https://jsonplaceholder.typicode.com/users/"+d)
.then(x=>x.json())
.then(j=>console.log(j))
}
```

---

## Refactoring Objective

The goal is to transform the original code into a modern, production-ready implementation by applying current JavaScript best practices:

* Use meaningful variable and function names.
* Use `async/await` instead of chained promises.
* Add input validation.
* Handle HTTP errors properly.
* Implement exception handling.
* Return data instead of logging directly.
* Improve readability and maintainability.

---

## AI Prompts Used

### Prompt 1

```text
Refactor the following JavaScript function into modern ES2023 syntax using async/await and clean code principles:

function getUser(d){ return
fetch("https://jsonplaceholder.typicode.com/users/"+d)
.then(x=>x.json())
.then(j=>console.log(j))
}
```

### Prompt 2

```text
Improve the refactored code for production use. Add input validation, error handling, descriptive variable names, and proper HTTP response validation.
```

### Prompt 3

```text
Apply JavaScript clean code and maintainability best practices. Ensure the function returns the user data instead of logging it directly.
```

---

## Refactoring Analysis

### Issues Found in the Original Code

| Issue             | Description                                |
| ----------------- | ------------------------------------------ |
| Poor naming       | Variable `d` is not descriptive            |
| No validation     | Invalid IDs are not handled                |
| No error handling | Network and HTTP failures are ignored      |
| Promise chaining  | Less readable than async/await             |
| Side effects      | Logs data directly instead of returning it |
| Maintainability   | Difficult to extend and test               |

---

## Final Production-Ready Version

```javascript
const API_BASE_URL = "https://jsonplaceholder.typicode.com/users";

async function getUser(userId) {
  if (!userId) {
    throw new Error("A valid user ID is required.");
  }

  try {
    const response = await fetch(`${API_BASE_URL}/${userId}`);

    if (!response.ok) {
      throw new Error(
        `Failed to fetch user. Status: ${response.status}`
      );
    }

    const user = await response.json();

    return user;
  } catch (error) {
    console.error("Error retrieving user:", error);
    throw error;
  }
}
```

---

## Example Usage

```javascript
async function main() {
  try {
    const user = await getUser(1);
    console.log(user);
  } catch (error) {
    console.error(error.message);
  }
}

main();
```

---

## Improvements Achieved

### Readability

* Replaced cryptic variable names with descriptive names.
* Used template literals for URL construction.
* Adopted async/await syntax.

### Reliability

* Added validation for required input.
* Added HTTP status verification.
* Added centralized error handling.

### Maintainability

* Extracted the API URL into a constant.
* Reduced nesting and promise chaining.
* Made the function easier to test and extend.

### Production Readiness

* Handles network failures gracefully.
* Handles API errors correctly.
* Returns data for reuse by other components.
* Follows modern JavaScript best practices.

---

## Conclusion

The original implementation was functional but lacked proper error handling, validation, readability, and maintainability. By leveraging AI-assisted refactoring, the code was transformed into a production-ready solution that follows modern JavaScript standards, clean code principles, and robust error management practices.

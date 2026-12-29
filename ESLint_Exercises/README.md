
# ESLint Practical Exercise

## 1. Introduction

ESLint is a JavaScript linting tool. It analyzes JavaScript code and identifies possible errors and coding-style problems.

## 2. Installation

First, Node.js and npm were checked. ESLint was then installed using the following command:

    npm.cmd install eslint --save-dev

The ESLint configuration file was created as:

    eslint.config.js

## 3. Testing the Code

A poorly formatted JavaScript file named `messy-example.js` was created.

The following command was used to check the file:

    npx.cmd eslint messy-example.js

ESLint identified problems such as:
- Incorrect indentation.
- Missing semicolons.
- Undefined variables.

## 4. Automatic Correction

The following command was used to automatically fix problems that ESLint could correct:

    npx.cmd eslint messy-example.js --fix

After running the command, the file was checked again:

    npx.cmd eslint messy-example.js

## 5. Testing the Corrected Example

A second file named `fixed-example.js` was created with properly formatted JavaScript code.

It was checked using:

    npx.cmd eslint fixed-example.js

## 6. Conclusion

This exercise demonstrated how ESLint helps developers identify coding problems and maintain clean, consistent JavaScript code. It also showed how automatic correction can improve code formatting.

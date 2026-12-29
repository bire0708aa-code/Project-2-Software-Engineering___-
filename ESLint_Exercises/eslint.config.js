const js = require("@eslint/js");

module.exports = [
    js.configs.recommended,
    {
        files: ["**/*.js"],
       languageOptions: {
    ecmaVersion: "latest",
    sourceType: "commonjs",
    globals: {
        console: "readonly"
    }
},
        rules: {
            semi: "error",
            quotes: ["error", "double"],
            indent: ["error", 4],
            "no-unused-vars": "warn"
        }
    }
];
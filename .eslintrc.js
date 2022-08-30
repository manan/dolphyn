module.exports =  {
    parser:  '@typescript-eslint/parser',
    extends:  [
        'plugin:@typescript-eslint/recommended'
    ],
    parserOptions:  {
        ecmaVersion:  2018,
        sourceType:  'module',
    },
    rules: {
        "@typescript-eslint/array-type": ["error", "generic"],
        "@typescript-eslint/interface-name-prefix": ["error", "always"],
        "quotes": ["error", "single"],
        "@typescript-eslint/no-non-null-assertion": ["off"],
        "@typescript-eslint/no-use-before-define": ["off"],
        "@typescript-eslint/explicit-function-return-type": ["off"]
    },
    globals : {
        'process': false,
        'require': false,
        'Promise': false,
        'module': false,
        '__dirname': false
    }
};

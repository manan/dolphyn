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
        'quotes': ['error', 'single'],
        '@typescript-eslint/no-non-null-assertion': ['off'],
        '@typescript-eslint/no-use-before-define': ['off'],
        '@typescript-eslint/explicit-function-return-type': ['off'],
        '@typescript-eslint/no-empty-function': ['off'],
        '@typescript-eslint/no-explicit-any': ['off']
    },
    globals : {
        'process': false,
        'require': false,
        'Promise': false,
        'module': false,
        '__dirname': false
    }
};

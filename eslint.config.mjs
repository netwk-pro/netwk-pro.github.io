/* ==========================================================================
eslint.config.mjs

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================= */

import js from '@eslint/js'; // Provides ESLint core rules and recommended config
import jsonPlugin from '@eslint/json'; // JSON plugin
import eslintConfigPrettier from 'eslint-config-prettier'; // Prettier config to disable conflicting ESLint rules
import jsdocPlugin from 'eslint-plugin-jsdoc'; // JSDoc plugin
import sveltePlugin from 'eslint-plugin-svelte'; // Svelte plugin
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import { fileURLToPath } from 'node:url';

// Absolute path to .gitignore, so ESLint skips everything Git ignores
const GITIGNORE_PATH = fileURLToPath(new URL('.gitignore', import.meta.url));

const GLOBALS = {
  ...globals.browser,
  ...globals.node,
  self: 'readonly',
  location: 'readonly',
  indexedDB: 'readonly',
  ...globals.vitest, // Add Vitest globals for test functions like afterEach, describe, etc.
};

// Define general ESLint rules (non-Svelte-specific)
const ESLINT_RULES = {
  indent: 'off', // Turn off the 'indent' rule, managed by Prettier
  quotes: 'off', // Turn off the 'quotes' rule, managed by Prettier
  semi: 'off', // Turn off the 'semi' rule, managed by Prettier
};

export default defineConfig([
  // Files ignored by Git (generated reports, build output, local files)
  includeIgnoreFile(GITIGNORE_PATH, 'Imported .gitignore patterns'),

  // Global ignores
  {
    ignores: [
      '.*', // Hidden files
      '*.xml', // XML files
      '**/.cache/**', // Cache directories
      '**/.vscode/**', // VSCode-specific files
      '**/coverage/**', // Coverage reports
      '**/build/**', // Distribution files
      'package-lock.json', // NPM lockfile
      '**/playwright-report/**', // Playwright report files
      'node_modules/', // Node.js dependencies
      '**/test-results/**', // Test results
      '.vite/', // Vite-specific cache directory
      '*.lock', // Lock files
      '.env*', // Environment files
    ],
  },

  // ESLint core recommended configuration
  {
    files: ['**/*.mjs', '**/*.cjs', '**/*.js', '**/*.svelte'],
    extends: [js.configs.recommended],
  },

  // General JavaScript/Node.js configuration
  {
    files: ['**/*.mjs', '**/*.cjs', '**/*.js'],
    languageOptions: {
      globals: GLOBALS,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    plugins: {
      jsdoc: jsdocPlugin, // Include JSDoc plugin
    },
    rules: {
      ...eslintConfigPrettier.rules, // Prettier config to disable conflicting ESLint rules (scoped)
      ...ESLINT_RULES, // Additional custom rules

      // Updated unused variable handling:
      // - Ignore args starting with "_"
      // - Ignore vars starting with "_"
      // - Allow unused catch variables named "_err" or any "_*"
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      'jsdoc/check-alignment': 'warn', // Ensure JSDoc block tags are aligned
      'jsdoc/check-param-names': 'warn', // Checks parameter names in JSDoc
      'jsdoc/check-tag-names': [
        'warn',
        {
          definedTags: ['updated'], // Allow custom @updated tag
        },
      ],
      'jsdoc/check-types': 'warn', // Checks if types in JSDoc are defined correctly
      'jsdoc/require-param': 'warn', // Requires @param in JSDoc
      'jsdoc/require-returns': 'warn', // Requires @returns in JSDoc
      'jsdoc/require-jsdoc': [
        'warn',
        {
          publicOnly: true,
          require: {
            FunctionDeclaration: true,
            MethodDefinition: true,
            ClassDeclaration: true,
          },
        },
      ],
    },
  },

  // JSON-specific configuration
  {
    files: ['**/*.json'],
    plugins: {
      json: jsonPlugin,
    },
    language: 'json/json',
    extends: ['json/recommended'],
  },

  // JSONC-specific configuration
  {
    files: ['**/*.jsonc'],
    plugins: {
      json: jsonPlugin,
    },
    language: 'json/jsonc',
    languageOptions: {
      allowTrailingCommas: true,
    },
    extends: ['json/recommended'],
  },

  // Svelte-specific configuration
  {
    files: ['**/*.mjs', '**/*.cjs', '**/*.js', '**/*.svelte'],
    extends: [sveltePlugin.configs.recommended, sveltePlugin.configs.prettier],
  },
  {
    files: ['**/*.svelte'],
    languageOptions: {
      globals: GLOBALS,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      'svelte/no-at-html-tags': 'warn', // Warn on use of @html (security risk)
      'svelte/require-optimized-style-attribute': 'warn', // Recommend optimized style attributes
    },
  },

  // TEMPORARY: existing svelte/no-navigation-without-resolve violations,
  // surfaced when the eslint-plugin-svelte recommended config began applying.
  // Scoped to the files that currently violate it; new files remain checked.
  // Remove each entry as its file is remediated.
  {
    files: [
      'src/lib/components/LegalNav.svelte',
      'src/lib/components/RedirectPage.svelte',
      'src/lib/components/foss/FossItemContent.svelte',
      'src/lib/components/foss/ObtainiumBlock.svelte',
      'src/lib/components/layout/HeaderDefault.svelte',
      'src/lib/components/layout/HeaderHome.svelte',
      'src/lib/pages/AboutContent.svelte',
      'src/lib/pages/HomeContent.svelte',
      'src/lib/pages/LicenseContent.svelte',
      'src/lib/pages/PGPContent.svelte',
      'src/lib/pages/TermsConditionsContent.svelte',
      'src/lib/pages/TermsUseContent.svelte',
    ],
    rules: {
      'svelte/no-navigation-without-resolve': 'off',
    },
  },

  // TEMPORARY: existing svelte/require-each-key violations, surfaced when the
  // eslint-plugin-svelte recommended config began applying. Scoped to the
  // files that currently violate it; new files remain checked. Remove each
  // entry as its file is remediated.
  {
    files: [
      'src/lib/components/Badges.svelte',
      'src/lib/components/LegalNav.svelte',
      'src/lib/components/SocialMedia.svelte',
      'src/lib/components/foss/FossFeatures.svelte',
      'src/lib/components/foss/FossItemContent.svelte',
      'src/lib/components/layout/Footer.svelte',
      'src/lib/components/layout/HeaderDefault.svelte',
      'src/lib/components/layout/HeaderHome.svelte',
      'src/lib/pages/FossContent.svelte',
      'src/lib/pages/LicenseContent.svelte',
      'src/lib/pages/PGPContent.svelte',
      'src/lib/pages/TermsConditionsContent.svelte',
      'src/lib/pages/TermsUseContent.svelte',
    ],
    rules: {
      'svelte/require-each-key': 'off',
    },
  },

  // Vitest-specific configuration
  {
    files: ['**/*.test.js', '**/*.spec.js', '**/vitest-setup-client.js'], // Test-related files
    languageOptions: {
      globals: {
        ...GLOBALS,
        afterEach: 'readonly', // Explicitly declare afterEach as a global
      },
    },
    rules: {
      'no-undef': 'off', // Turn off no-undef for test globals
    },
  },
]);

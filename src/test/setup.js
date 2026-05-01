import '@testing-library/jest-dom';
import { fc } from '@fast-check/vitest';

// Configure fast-check global settings
fc.configureGlobal({ numRuns: 100 });

import { Book } from '@/types/book';

// Self-hosted personal library: do not auto-import bundled demo sample books
// on fresh browsers or devices.
const EMPTY_DEMO_BOOKS: Book[] = [];

export const useDemoBooks = () => EMPTY_DEMO_BOOKS;

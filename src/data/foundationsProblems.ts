import { DsaPattern, DsaProblem } from '../types/curriculum';
import { LOOPS_PROBLEMS } from './foundations/01-loops';
import { STRINGS_PROBLEMS } from './foundations/02-strings';
import { LISTS_PROBLEMS } from './foundations/03-lists';
import { TUPLES_PROBLEMS } from './foundations/04-tuples';
import { DICTIONARIES_PROBLEMS } from './foundations/05-dictionaries';
import { SETS_PROBLEMS } from './foundations/06-sets';
import { FUNCTIONS_PROBLEMS } from './foundations/07-functions';
import { FUNCTIONAL_PROBLEMS } from './foundations/08-functional';
import { RECURSION_PROBLEMS } from './foundations/09-recursion';
import { COMPREHENSIONS_PROBLEMS } from './foundations/10-comprehensions';
import { FILES_PROBLEMS } from './foundations/11-files';
import { EXCEPTIONS_PROBLEMS } from './foundations/12-exceptions';

export const FOUNDATIONS_TOPICS: DsaPattern[] = [
  {
    id: 'pf-loops',
    number: '01',
    title: 'Loops & Control Flow',
    tagline: 'for, while, range, break, continue, pass, nested loops, loop-else, accumulators & dry runs.',
  },
  {
    id: 'pf-strings',
    number: '02',
    title: 'Strings',
    tagline: 'Indexing, slicing, immutability, membership, split, join, strip, replace, find & f-strings.',
  },
  {
    id: 'pf-lists',
    number: '03',
    title: 'Lists & 2D Arrays',
    tagline: 'Create, slice, mutate, append/extend/insert/pop/sort, copying vs aliasing, enumerate & zip.',
  },
  {
    id: 'pf-tuples',
    number: '04',
    title: 'Tuples',
    tagline: 'Packing, unpacking, starred unpacking, immutability & lexicographical sequence comparisons.',
  },
  {
    id: 'pf-dicts',
    number: '05',
    title: 'Dictionaries',
    tagline: 'Key-value model, get, update, pop, items(), frequency maps & nested dictionaries.',
  },
  {
    id: 'pf-sets',
    number: '06',
    title: 'Sets',
    tagline: 'Uniqueness, add/remove/discard, union, intersection, difference & symmetric difference.',
  },
  {
    id: 'pf-functions',
    number: '07',
    title: 'Functions',
    tagline: 'def, parameters, return, scope, docstrings, defaults, keyword args, *args & **kwargs.',
  },
  {
    id: 'pf-functional',
    number: '08',
    title: 'Functional Tools',
    tagline: 'lambda, map, filter, sorted key callbacks, any, all, global & nonlocal scope.',
  },
  {
    id: 'pf-recursion',
    number: '09',
    title: 'Recursion',
    tagline: 'Base & recursive cases, call stack unwinding, recursion depth & iterative alternatives.',
  },
  {
    id: 'pf-comprehensions',
    number: '10',
    title: 'Comprehensions & Generators',
    tagline: 'List/set/dict comprehensions, generator expressions, yield, iterators & lazy evaluation.',
  },
  {
    id: 'pf-files',
    number: '11',
    title: 'Files & CSV',
    tagline: 'Paths, open/read/write/append, context manager, UTF-8, pathlib, folders & csv module.',
  },
  {
    id: 'pf-exceptions',
    number: '12',
    title: 'Exceptions',
    tagline: 'try/except/else/finally, raise, custom exception classes & input validation.',
  },
];

export const FOUNDATIONS_PROBLEMS: DsaProblem[] = [
  ...LOOPS_PROBLEMS,
  ...STRINGS_PROBLEMS,
  ...LISTS_PROBLEMS,
  ...TUPLES_PROBLEMS,
  ...DICTIONARIES_PROBLEMS,
  ...SETS_PROBLEMS,
  ...FUNCTIONS_PROBLEMS,
  ...FUNCTIONAL_PROBLEMS,
  ...RECURSION_PROBLEMS,
  ...COMPREHENSIONS_PROBLEMS,
  ...FILES_PROBLEMS,
  ...EXCEPTIONS_PROBLEMS,
];

import { chapters1to5 } from './chapters1to5';
import { chapters6to10 } from './chapters6to10';
import { chapters11to15 } from './chapters11to15';
import { StudyChapter } from '../types';

export const allChapters: StudyChapter[] = [
  ...chapters1to5,
  ...chapters6to10,
  ...chapters11to15
];

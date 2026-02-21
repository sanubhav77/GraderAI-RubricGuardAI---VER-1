import { Assignment, Submission, RubricCriterion } from './types';

export const MOCK_RUBRIC: RubricCriterion[] = [
  {
    id: 'crit_1',
    label: 'Thesis Statement',
    description: 'Clearly states the central argument of the essay.',
    maxScore: 10,
  },
  {
    id: 'crit_2',
    label: 'Evidence & Analysis',
    description: 'Uses specific examples from the text to support claims.',
    maxScore: 10,
  },
  {
    id: 'crit_3',
    label: 'Organization',
    description: 'Logical flow of ideas and paragraphs.',
    maxScore: 5,
  },
];

export const MOCK_ASSIGNMENT: Assignment = {
  id: 'assign_101',
  title: 'Analysis of "The Yellow Wallpaper"',
  courseId: 'ENG_202',
  rubric: MOCK_RUBRIC,
};

const LOREM_TEXT = `The protagonist's descent into madness is portrayed not just through her actions, but through the very environment she inhabits. 
The yellow wallpaper becomes a mirror of her psyche. At first, she merely dislikes it, calling it "repellant." 
However, as her confinement continues, she begins to see patterns, specifically a woman stooping down and creeping behind the pattern. 
This hallucination represents her own trapped state within the domestic sphere. 
Gilman uses this symbol to critique the "rest cure" prescribed to women, suggesting that isolation feeds mental instability rather than curing it. 
The ending, where she creeps over her husband, signifies a total break from reality, but also a twisted form of liberation from his control.`;

export const MOCK_SUBMISSIONS: Submission[] = [
  { id: 'sub_1', studentName: 'Alice Chen', content: LOREM_TEXT, status: 'pending' },
  { id: 'sub_2', studentName: 'Bob Smith', content: "The story is about a woman who goes crazy. She sees things in the wall. It is yellow. I think she is sick.", status: 'pending' },
  { id: 'sub_3', studentName: 'Charlie Davis', content: LOREM_TEXT, status: 'pending' },
  { id: 'sub_4', studentName: 'Diana Prince', content: "Gilman writes well. The wallpaper is a symbol. It shows how women were treated.", status: 'pending' },
  { id: 'sub_5', studentName: 'Evan Wright', content: LOREM_TEXT, status: 'pending' },
  { id: 'sub_6', studentName: 'Fiona Gallagher', content: "I didn't like the ending. It was confusing.", status: 'pending' },
];

export const COURSES = [
  { id: 'ENG_202', name: 'ENG 202: American Literature' },
  { id: 'HIS_101', name: 'HIS 101: World History' },
];
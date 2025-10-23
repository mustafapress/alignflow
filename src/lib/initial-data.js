export const initialData = {
  boards: [
    {
      id: 'board-1',
      title: 'AlignFlow Project',
      lists: [
        {
          id: 'list-1',
          title: 'To Do',
          cards: [
            { id: 'card-1', content: 'Set up Next.js project' },
            { id: 'card-2', content: 'Create mock data structure' },
          ],
        },
        {
          id: 'list-2',
          title: 'In Progress',
          cards: [
            { id: 'card-3', content: 'Build the main Board UI' },
          ],
        },
        {
          id: 'list-3',
          title: 'Done',
          cards: [
            { id: 'card-4', content: 'Decide on the project plan' },
          ],
        },
      ],
    },
  ],
};
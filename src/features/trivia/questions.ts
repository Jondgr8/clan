export interface Question {
  id: string;
  text: string;
  /** Four answers, shown as A to D. Up to about 40 characters, which wraps onto two lines. */
  options: readonly [string, string, string, string];
  /** Index into `options`. */
  answer: number;
}

/** Asked in this order, then from the top again. */
export const questions: readonly Question[] = [
  {
    id: 'who',
    text: 'Who is Ndiritu Muriithi?',
    options: ['A footballer', 'A musician', 'A Kenyan politician and economist', 'A comedian'],
    answer: 2,
  },
  {
    id: 'county',
    text: 'Which county was Muriithi Governor of?',
    options: ['Nyeri', 'Nakuru', 'Laikipia', 'Kiambu'],
    answer: 2,
  },
  {
    id: 'born',
    text: 'When was Muriithi born?',
    options: ['10 February 1967', '10 February 1970', '15 March 1965', '20 December 1968'],
    answer: 0,
  },
  {
    id: 'uncle',
    text: "Who was Muriithi's famous uncle?",
    options: ['Uhuru Kenyatta', 'Former President Mwai Kibaki', 'Raila Odinga', 'William Ruto'],
    answer: 1,
  },
  {
    id: 'training',
    text: "What is Muriithi's job by training?",
    options: ['Doctor', 'Lawyer', 'Economist', 'Teacher'],
    answer: 2,
  },
  {
    id: 'primary-school',
    text: 'Which primary school did Muriithi attend?',
    options: ['Starehe Primary', 'Shamanei Primary School', 'Mangu Primary', 'Nairobi Primary'],
    answer: 1,
  },
  {
    id: 'high-school',
    text: 'Which high school did Muriithi attend for his A-Levels?',
    options: ['Starehe Boys', 'Alliance High School', 'Mangu High School', 'Nairobi School'],
    answer: 1,
  },
  {
    id: 'canada',
    text: 'What did Muriithi study in Canada?',
    options: ['Medicine', 'Law', 'Economics and Finance', 'Engineering'],
    answer: 2,
  },
  {
    id: 'before-politics',
    text: 'Where did Muriithi work before politics?',
    options: ['Central Bank', 'International Finance Corporation (IFC)', 'KRA', 'Safaricom'],
    answer: 1,
  },
  {
    id: 'constituency',
    text: 'Which constituency was Muriithi MP for?',
    options: ['Laikipia East', 'Laikipia North', 'Laikipia West', 'Nyahururu'],
    answer: 2,
  },
  {
    id: 'mp-years',
    text: 'When was Muriithi MP for Laikipia West?',
    options: ['2002 to 2007', '2007 to 2013', '2013 to 2017', '2017 to 2022'],
    answer: 1,
  },
  {
    id: 'minister',
    text: 'What minister job did he have as MP?',
    options: [
      'Assistant Minister for Health',
      'Assistant Minister for Industrialization',
      'Assistant Minister for Education',
      'Assistant Minister for Agriculture',
    ],
    answer: 1,
  },
  {
    id: 'governor-year',
    text: 'When did Muriithi become Governor of Laikipia?',
    options: ['2013', '2017', '2022', '2024'],
    answer: 1,
  },
  {
    id: 'election-2017',
    text: 'How did Muriithi win in the 2017 election?',
    options: ['On Jubilee ticket', 'On ODM ticket', 'As an Independent Candidate', 'He was appointed'],
    answer: 2,
  },
];

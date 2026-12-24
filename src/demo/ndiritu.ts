import type { ClanContent, Comment } from '@/features/clan/types';
import clanRules from '@/assets/docs/clan-rules.pdf';
import recordSoFar from '@/assets/docs/record-so-far.pdf';
import { galleryPicture } from './pictures';

/* The inside of Niko na Ndiritu, a Clan about a real candidate.
   Real: the photos (from his campaign's gallery), the videos, the links, and every fact about his career.
   The documents are made by scripts/make-docs.mjs from this Clan's rules and its second topic.
   Made up: the members and what they write. The app says so wherever they appear, and their
   comments keep to opinions, questions and the public record. */

/** Posts every topic, under the Clan's own picture. Not a person's name, since the picture is of Ndiritu. */
export const chief: [handle: string, name: string] = ['team_ndiritu', 'Team Ndiritu'];

export const members: [handle: string, name: string][] = [
  ['wanjiru_k', 'Wanjiru Kamau'],
  ['lekishon_j', 'Joseph Lekishon'],
  ['achieng_nyh', 'Beatrice Achieng'],
  ['kimani_dairy', 'Peter Kimani'],
  ['nasieku_l', 'Grace Nasieku'],
  ['mutahi_rumuruti', 'Simon Mutahi'],
  ['amina_nanyuki', 'Amina Hassan'],
  ['koech_teaches', 'Daniel Koech'],
  ['muthoni_biz', 'Lucy Muthoni'],
  ['ekiru_p', 'Paul Ekiru'],
  ['njeri_sipili', 'Esther Njeri'],
];

const nameOf = Object.fromEntries(members);
const HOUR = 60;

const comments = (topic: string, list: [handle: string, minutesAgo: number, up: number, down: number, text: string][]): Comment[] =>
  list.map(([handle, minutesAgo, up, down, text], index) => ({
    id: `${topic}-${index + 1}`,
    author: nameOf[handle],
    handle,
    text,
    postedAt: Date.now() - minutesAgo * 60_000,
    up,
    down,
  }));

const album = (slug: string, label: string, name: string, descriptions: string[]) => ({
  id: slug,
  label,
  name,
  photos: descriptions.map((alt, index) => ({ src: galleryPicture(`${slug}-${index + 1}`), alt })),
});

export const content: ClanContent = {
  isSample: true,
  topics: [
    {
      id: 'man-for-the-job',
      title: 'Ndiritu, the man for the job',
      text: 'An economist who has already sat in the Governor’s chair. He knows the budget, the county and what was left unfinished. We believe that is who Laikipia needs in 2027. What makes him the right person for you, and what do you want to hear from him first?',
      image: galleryPicture('nyahururu-5'),
      postedAt: Date.now() - 2 * HOUR * 60_000,
      likes: 10,
      comments: comments('man-for-the-job', [
        ['kimani_dairy', 105, 8, 0, 'For me it is agriculture. His plan talks about irrigation, cold storage and better prices for milk and meat. I want to hear how the first year would look for a small dairy farmer.'],
        ['muthoni_biz', 92, 7, 0, 'Experience counts. He would not need two years to learn how a county works.'],
        ['ekiru_p', 80, 5, 1, 'Experience is good, but he also has to explain what he would do differently this time. We should ask him that directly.'],
        ['wanjiru_k', 74, 6, 0, '@ekiru_p Agreed. Let us collect the questions here, so they are ready for the next meeting.'],
        ['nasieku_l', 51, 9, 0, 'Water first. If homes and livestock have water, everything else in Laikipia North gets easier.'],
        ['koech_teaches', 33, 4, 0, 'My question is about vocational training. How many young people, in which trades, and by when?'],
      ]),
    },
    {
      id: 'political-journey',
      title: 'Evaluating Ndiritu’s political journey over the years',
      text: 'The record so far:\n\n2007–2013: MP for Laikipia West and Assistant Minister for Industrialisation under President Kibaki.\n2017: elected Governor of Laikipia as an independent, after losing the Jubilee nomination.\n2022: lost the seat to Joshua Irungu.\nDecember 2024: sworn in as chairperson of the Kenya Revenue Authority.\n2026: took over as Kenya Reform Party leader and announced he is running for Governor again.\n\nWhat went well, what did not, and what should we learn from it?',
      image: galleryPicture('traders-3'),
      postedAt: Date.now() - 8 * HOUR * 60_000,
      likes: 9,
      comments: comments('political-journey', [
        ['mutahi_rumuruti', 7 * HOUR, 7, 0, 'Winning as an independent in 2017 stands out for me. It is hard to do in Kenya without a big party behind you.'],
        ['amina_nanyuki', 6 * HOUR + 20, 6, 1, 'We should be honest about 2022 too. He was the sitting Governor and he lost. What did voters tell him then, and what has changed?'],
        ['lekishon_j', 6 * HOUR, 5, 0, '@amina_nanyuki Fair question. A campaign that listens to that answer will be a stronger one.'],
        ['muthoni_biz', 4 * HOUR, 6, 0, 'The Smart Towns programme is what I remember most from his term. I would like to see a town by town list of what was finished and what was not.'],
        ['achieng_nyh', 150, 4, 1, 'His time at KRA cuts both ways. He understands public money, but people are tired of taxes. He will be asked about it at every stop.'],
      ]),
    },
  ],
  albums: [
    album('igwamiti', 'Igwamiti', 'Thank you, Igwamiti', [
      'Four men greeting each other in front of a tent',
      'Rows of supporters in campaign caps sitting under a tent',
      'People signing a large Niko na Ndiritu board',
      'Two men embracing in front of a seated crowd',
      'Guests shaking hands at the edge of a tent',
      'Three women walking across the field at the meeting',
    ]),
    album('nyahururu', 'Nyahururu', 'Gumzo ya Jioni, Nyahururu', [
      'A woman speaking into a microphone at an evening meeting',
      'Men sitting on a bench outside a shop, one holding a microphone',
      'People raising their hands to speak at the roadside',
      'A stop at a roasted maize stand at dusk',
      'A speaker in a blue shirt addressing people in the evening',
      'A speaker in a green cap answering questions at night',
    ]),
    album('olmoran', 'Olmoran', 'Meet the people, Olmoran', [
      'A handshake with a woman in a headscarf in Olmoran town',
      'A crowd walking down the main street',
      'A speaker in a green cap pointing across the crowd',
      'A speaker with a microphone, seen from inside the crowd',
      'Local leaders sitting in a circle, talking',
      'A man in a white cap making his point',
    ]),
    album('traders', 'Traders', 'Nyahururu market traders', [
      'A full hall of market traders',
      'Traders listening from their seats',
      'A speaker in a blue shirt standing among the traders',
      'The speaker seen from the back of the hall',
      'A man in a black jacket speaking to the hall',
      'A man in a green cap speaking with his arm raised',
    ]),
    album('farmers', 'Farmers', 'Muhotetu dairy farmers', [
      'Farmers sitting around a table under a green and white tent',
      'A demonstration of how to store animal feed',
      'Two trainers reading from booklets',
      'A trainer preparing dry feed in front of the tent',
      'Farmers listening during the training',
      'A man in a blue cap holding his notes',
    ]),
  ],
  docs: [
    { id: 'record-so-far', title: 'Ndiritu Muriithi: the record so far', pages: 1, size: '37 KB', url: recordSoFar, sharedAt: Date.now() - 8 * HOUR * 60_000 },
    { id: 'clan-rules', title: 'Niko na Ndiritu: Clan rules', pages: 1, size: '27 KB', url: clanRules, sharedAt: Date.now() - 9 * HOUR * 60_000 },
  ],
  links: [
    { title: 'Ndiritu’s campaign website', url: 'https://www.teamndiritumuriithi.co.ke/', image: galleryPicture('igwamiti-1') },
    { title: 'Our vision for Laikipia', url: 'https://www.teamndiritumuriithi.co.ke/vision/', image: galleryPicture('olmoran-2') },
    { title: 'Key achievements', url: 'https://www.teamndiritumuriithi.co.ke/achievements/', image: galleryPicture('farmers-2') },
    { title: 'Campaign photo gallery', url: 'https://www.teamndiritumuriithi.co.ke/gallery/', image: galleryPicture('traders-1') },
    { title: 'Ndiritu on TikTok', url: 'https://www.tiktok.com/@ndiritumuriithi' },
    { title: 'Ndiritu on Facebook', url: 'https://www.facebook.com/share/19EEF1w5wL/' },
  ],
  streams: [
    {
      id: 'leadership-by-example',
      youtubeId: 'G26OgrrvBC0',
      kind: 'Documentary',
      title: 'Leadership by Example',
      text: 'A short film about Ndiritu Muriithi as a Member of Parliament: setting a vision, serving the community and building a team. Shown at the Open Innovation Africa Summit in 2012.',
      by: 'Moses Sitati',
      year: 2012,
      length: '5:46',
      cover: galleryPicture('stream-leadership'),
    },
    {
      id: 'footsteps-of-kibaki',
      youtubeId: 'rsY8tynwrBc',
      kind: 'Documentary',
      title: 'In the footsteps of Uncle Kibaki',
      text: 'The Star’s profile of Ndiritu Muriithi, then Governor of Laikipia, on how his uncle, former President Mwai Kibaki, shaped his life.',
      by: 'The Star Kenya',
      year: 2021,
      length: '6:23',
      cover: galleryPicture('stream-kibaki'),
    },
    {
      id: 'outgoing-governor',
      youtubeId: 'opNe0-6SKO4',
      kind: 'Interview',
      title: 'The outgoing Governor on his experiences',
      text: 'KTN News sits down with Ndiritu Muriithi in August 2022, at the end of his term as Governor of Laikipia.',
      by: 'KTN News Kenya',
      year: 2022,
      length: '10:00',
      cover: galleryPicture('stream-ktn'),
    },
  ],
};

// The footer shared by incidentdatabase.ai, docs.incidentdatabase.ai, and bib.incidentdatabase.ai,
// so readers can move between the three sites. When changing a link here, change it in the other
// two as well: the `footer` config in responsible-ai-collaborative/aiid and the footer in
// responsible-ai-collaborative/bibliography's index.html.
export const footerGroups = [
  {
    title: 'Research and Definitions',
    links: [
      ['AI Incident Review', 'https://incidentdatabase.ai/journal/'],
      ['Editor’s Guide', '/editors-guide/'],
      ['Database Roadmap', '/roadmap/'],
      ['Related Work', 'https://bib.incidentdatabase.ai/'],
      ['Download Complete Database', 'https://incidentdatabase.ai/research/snapshots/'],
    ],
  },
  {
    title: 'Responsible AI Collaborative',
    links: [
      ['About', 'https://incidentdatabase.ai/about/'],
      ['Related Databases', 'https://bib.incidentdatabase.ai/#tracker-directory'],
      ['Leaderboard', 'https://incidentdatabase.ai/summaries/leaderboard/'],
      ['Contact and Follow', 'https://incidentdatabase.ai/contact/'],
    ],
  },
  {
    title: 'Data Tools',
    links: [
      ['Apps and Summaries', 'https://incidentdatabase.ai/about_apps/'],
      ['All Incidents in List Form', 'https://incidentdatabase.ai/summaries/incidents/'],
      ['Classifications View', 'https://incidentdatabase.ai/apps/classifications/'],
      ['Taxonomies', 'https://incidentdatabase.ai/taxonomies/'],
    ],
  },
  {
    title: 'AI Incident Database',
    links: [
      ['Submission Queue', 'https://incidentdatabase.ai/apps/submitted/'],
      ['Flagged Incidents', 'https://incidentdatabase.ai/summaries/flagged/'],
      ['Terms of use', 'https://incidentdatabase.ai/terms-of-use/'],
      ['Privacy Policy', 'https://incidentdatabase.ai/privacy-policy/'],
    ],
  },
];

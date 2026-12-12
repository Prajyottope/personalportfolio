import { achievements, projects, testimonials } from "../constants";
import { SKILLS } from "../constants/skills";

const stopWords = new Set([
  "a",
  "about",
  "an",
  "and",
  "are",
  "can",
  "do",
  "does",
  "has",
  "he",
  "it",
  "they",
  "them",
  "their",
  "for",
  "from",
  "how",
  "i",
  "in",
  "is",
  "me",
  "of",
  "on",
  "or",
  "tell",
  "the",
  "to",
  "what",
  "which",
  "we",
  "with",
  "many",
  "should",
  "him",
  "his",
  "you",
]);

const queryExpansions = {
  who: ["student", "undergraduate", "university", "education"],
  subjects: ["fundamentals", "coursework", "data", "structures", "algorithms"],
  studied: ["fundamentals", "coursework", "data", "structures", "algorithms"],
  tech: ["technology", "technologies", "stack", "programming"],
  technology: ["tech", "technologies", "stack", "programming"],
  technologies: ["tech", "technology", "stack", "programming"],
  stack: ["tech", "technology", "technologies", "programming"],
  skills: ["technology", "technologies", "programming"],
  hire: ["internship", "problem", "solving", "achievement", "skills"],
  hiring: ["internship", "problem", "solving", "achievement", "skills"],
  projects: ["project", "work", "built"],
  project: ["projects", "work", "built"],
  experience: ["projects", "project", "built"],
};

const tokenize = (text) =>
  (text.toLowerCase().match(/[a-z0-9+#.]+/g) || []).filter(
    (token) => !stopWords.has(token)
  );

const documents = [
  {
    id: "profile",
    title: "About Prajyot",
    section: "about",
    content:
      "Tope Prajyot Bhausaheb is a Computer Science undergraduate at VIT-AP University. He is pursuing a B.Tech in Computer Science and Engineering from January 2024 to June 2028. He has strong problem-solving skills, a foundation in data structures and algorithms, object-oriented programming, DBMS, operating systems, and computer networks. He is proficient in Java, has solved 600+ LeetCode problems with a highest contest rating of 1675, and is seeking an SDE internship to build scalable and reliable software.",
  },
  {
    id: "contact",
    title: "Contact Prajyot",
    section: "contact",
    content:
      "Prajyot is open to SDE internship opportunities. Contact him using the portfolio Contact section or email prajyottope37@gmail.com. A resume can be requested from the About section.",
  },
  ...projects.map((project) => ({
    id: `project-${project.name}`,
    title: project.name,
    section: "projects",
    content: [
      project.name,
      project.description,
      ...(project.tags || []).map((tag) => tag.name),
      ...(project.features || []),
    ].join(" "),
  })),
  {
    id: "skills-overview",
    title: "Technical skills and technology stack",
    section: "skills",
    keywords: ["technologies", "technology", "tech", "stack", "programming"],
    content: `Prajyot's technical stack includes ${Object.values(SKILLS)
      .map((skill) => skill.label)
      .join(", ")}.`,
  },
  ...Object.values(SKILLS).map((skill) => ({
    id: `skill-${skill.name}`,
    title: skill.label,
    section: "skills",
    keywords: ["technology", "technologies", "tech", "stack", "programming"],
    content: `${skill.label}. ${skill.shortDescription}`,
  })),
  ...achievements.map((achievement) => ({
    id: `achievement-${achievement.company_name}`,
    title: achievement.title.join(", "),
    section: "achievements",
    content: [
      achievement.title.join(", "),
      achievement.company_name,
      achievement.date,
      ...(achievement.points || []),
    ].join(" "),
  })),
  ...testimonials.map((testimonial) => ({
    id: `highlight-${testimonial.name}`,
    title: testimonial.name,
    section: "testimonials",
    content: [
      testimonial.name,
      testimonial.testimonial,
      testimonial.designation,
      testimonial.company,
    ].join(" "),
  })),
];

const indexedDocuments = documents.map((document) => {
  const tokens = tokenize(
    `${document.title} ${document.content} ${(document.keywords || []).join(" ")}`
  );
  const titleTokens = new Set(tokenize(document.title));
  const termFrequencies = new Map();

  tokens.forEach((token) => {
    termFrequencies.set(token, (termFrequencies.get(token) || 0) + 1);
  });

  return {
    ...document,
    tokens,
    titleTokens,
    termFrequencies,
    length: tokens.length,
  };
});

const averageDocumentLength =
  indexedDocuments.reduce((sum, document) => sum + document.length, 0) /
  indexedDocuments.length;

const documentFrequency = new Map();
indexedDocuments.forEach((document) => {
  new Set(document.tokens).forEach((token) => {
    documentFrequency.set(token, (documentFrequency.get(token) || 0) + 1);
  });
});

export const retrievePortfolioContext = (query, limit = 4) => {
  const queryTermWeights = new Map();
  tokenize(query).forEach((token) => {
    queryTermWeights.set(token, 1);
    (queryExpansions[token] || []).forEach((expandedTerm) => {
      if (!queryTermWeights.has(expandedTerm)) {
        queryTermWeights.set(expandedTerm, 0.35);
      }
    });
  });
  if (!queryTermWeights.size) return [];

  const ranked = indexedDocuments
    .map((document) => {
      const score = [...queryTermWeights.entries()].reduce(
        (total, [term, queryWeight]) => {
          const frequency = document.termFrequencies.get(term) || 0;
          if (!frequency) return total;

          const frequencyInCorpus = documentFrequency.get(term) || 0;
          const inverseDocumentFrequency = Math.log(
            1 +
              (indexedDocuments.length - frequencyInCorpus + 0.5) /
                (frequencyInCorpus + 0.5)
          );
          const lengthNormalization =
            frequency +
            1.5 *
              (1 - 0.75 + 0.75 * (document.length / averageDocumentLength));

          const termScore =
            queryWeight *
            inverseDocumentFrequency *
            ((frequency * 2.5) / lengthNormalization);

          return (
            total +
            termScore * (document.titleTokens.has(term) ? 3 : 1)
          );
        },
        0
      );

      return { document, score };
    })
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, limit);

  return ranked.map(({ document }) => ({
    id: document.id,
    title: document.title,
    section: document.section,
    content: document.content,
  }));
};

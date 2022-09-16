import Fuse from 'fuse.js';

export const filterCommands = (commands, query) => {
  let titleWeight = 0.5;
  const defaultWeight = 1;
  if (query.length === 1) {
    titleWeight = 2;
  }

  const options = {
    includeScore: true,
    ignoreLocation: true,
    keys: [
      {
        name: 'sectionTitle',
        weight: titleWeight,
      },
      {
        name: 'title',
        weight: defaultWeight,
      },
      {
        name: 'subtitle',
        weight: defaultWeight,
      },
      {
        name: 'eventName',
        weight: defaultWeight * 0.5,
      },
    ],
  };

  const fuse = new Fuse(commands, options);
  return fuse.search(query);
};

export const reconstructResults = (results) => {
  if (results.length === 0) return results;

  const newResults = [];
  const sectionTitlesSeen = [];
  results.forEach((x) => {
    if (x.score > 0.3) return;

    const { sectionTitle } = x.item;
    const index = sectionTitlesSeen.indexOf(sectionTitle);
    if (index === -1) {
      sectionTitlesSeen.push(sectionTitle);
      const tempObject = {
        title: sectionTitle,
        subcommands: [x.item],
      };
      newResults.push(tempObject);
    } else {
      newResults[index].subcommands.push(x.item);
    }
  });
  return newResults;
};

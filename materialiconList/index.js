// // Install the package first
// // npm install material-file-icons

// import { getAllIcons } from 'material-file-icons';

// /**
//  * Returns all icons whose extensions include at least one extension that starts
//  * with the letter "s".
//  *
//  * @returns {Array} List of icon objects satisfying the criteria
//  */
// function iconsWithExtensionsStartingWithS() {
//   // get all icons
//   const allIcons = getAllIcons();

//   // filter those that have an `extensions` array,
//   // and at least one extension starts with 's'
//   const filtered = allIcons.filter(icon => {
//     if (!icon.extensions || !Array.isArray(icon.extensions)) return false;
//     return icon.extensions.some(ext => ext.toLowerCase().startsWith('s'));
//   });

//   return filtered;
// }

// // Example usage
// const icons = iconsWithExtensionsStartingWithS();
// console.log('Icons with extensions starting with "s":');
// icons.forEach(ic => {
//   console.log(`- ${ic.name} : [${ic.extensions.join(',')}]`);
// });


// import { getAllIcons } from 'material-file-icons';

// function findSocketRelatedIcons() {
//   const keywords = ['sock', 'socket', 'plugin', 'plug', 'dll', 'so', 'sys', 'drv', 'ko'];

//   return getAllIcons().filter(icon => {
//     const nameMatches = keywords.some(keyword =>
//       icon.name.toLowerCase().includes(keyword)
//     );

//     const extMatches = icon.extensions?.some(ext =>
//       keywords.some(keyword => ext.toLowerCase().includes(keyword))
//     );

//     const fileMatches = icon.files?.some(file =>
//       keywords.some(keyword => file.toLowerCase().includes(keyword))
//     );

//     return nameMatches || extMatches || fileMatches;
//   });
// }

// const matches = findSocketRelatedIcons();
// console.log('Possible socket/plugin/system file icons:');
// matches.forEach(icon => {
//   console.log(`- ${icon.name}`);
//   if (icon.extensions) console.log(`   Extensions: ${icon.extensions.join(', ')}`);
//   if (icon.files) console.log(`   Files: ${icon.files.join(', ')}`);
// });


import { getAllIcons } from 'material-file-icons';

function findDatabaseRelatedIcons() {
  const keywords = [
    'db', 'sql', 'sqlite', 'mysql', 'pgsql', 'postgres', 'prisma',
    'orm', 'schema', 'data', 'dump', 'mdb', 'accdb', 'mongo', 'database', 'dbml'
  ];

  return getAllIcons().filter(icon => {
    const nameMatches = keywords.some(keyword =>
      icon.name.toLowerCase().includes(keyword)
    );

    const extMatches = icon.extensions?.some(ext =>
      keywords.some(keyword => ext.toLowerCase().includes(keyword))
    );

    const fileMatches = icon.files?.some(file =>
      keywords.some(keyword => file.toLowerCase().includes(keyword))
    );

    return nameMatches || extMatches || fileMatches;
  });
}

const dbIcons = findDatabaseRelatedIcons();
console.log('📁 Database-related file icons:');
dbIcons.forEach(icon => {
  console.log(`- ${icon.name}`);
  if (icon.extensions) console.log(`   Extensions: ${icon.extensions.join(', ')}`);
  if (icon.files) console.log(`   Files: ${icon.files.join(', ')}`);
});

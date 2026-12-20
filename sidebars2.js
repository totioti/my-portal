/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  mySidebar: [
    'index',
    'integration',
    'page1',
    'page2',
    {
      type: 'category',
      label: 'folder1',
      link: {
        type: 'doc',
        id: 'folder1/index', // без .md
      },
      items: [
        'folder1/page1',
        'folder1/page2',
      ],
    },  
  ],
};

module.exports = sidebars;
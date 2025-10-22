// gatsby-config.js
require("dotenv").config();

module.exports = {
  siteMetadata: {
    title: `My Site`,
  },
  plugins: [
    {
      resolve: "gatsby-source-strapi",
      options: {
        apiURL: process.env.STRAPI_API_URL || "http://localhost:1337",
        collectionTypes: ["course","module","section","mathcourse","mathmodule","mathsection"],
        singleTypes: [],
        queryLimit: 1000,
      },
    },
  ],
};

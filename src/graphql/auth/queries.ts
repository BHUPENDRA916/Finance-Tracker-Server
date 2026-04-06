export const queries = `#graphql
  extend type Query {
    me: User!
    users: [User!]!
  }
`;

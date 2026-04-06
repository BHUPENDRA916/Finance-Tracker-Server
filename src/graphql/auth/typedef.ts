export const typedefs = `#graphql
enum UserRole {
  VIEWER
  ANALYST
  ADMIN
}

type User {
  id: ID!
  name: String!
  email: String!
  role: UserRole!
  budgets: [Budget!]
  transactions: [Transaction!]
}

type AuthPayload {
  token: String!
  user: User!
}
  
` ;

describe("Reddit Client App", () => {
  it("loads the homepage", () => {
    cy.visit("http://localhost:3000");
    cy.contains("RedditMinimal");
  });

  it("searches for posts", () => {
    cy.get('input[placeholder="Search Reddit"]').type("react");
    cy.get('input[placeholder="Search Reddit"]').type("{enter}");
  });

  it("clicks a subreddit", () => {
    cy.contains("r/reactjs").click();
  });

  it("opens comments on a post", () => {
    cy.contains("💬").first().click();
  });
});
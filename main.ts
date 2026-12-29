// Entry for make.fun bounty boost-x-daily-20261229-2000.
// Four quote posts on X (from @TooSapphire), each quoting and liking a
// @makefunai post, mentioning @makefunai, linking https://make.fun and
// carrying this round's play code. See POSTS.json for the full record.

export const entry = {
  bounty: "boost-x-daily-20261229-2000",
  bountyUrl: "https://make.fun/bounty/boost-x-daily-20261229-2000",
  xAccount: "@TooSapphire",
  playCode: "makefun-cobweb-maple-beret",
  posts: [
    {
      quoted: "https://x.com/makefunai/status/2137903835045847298",
      quote: "https://x.com/TooSapphire/status/2138035077812834441",
      liked: true,
    },
    {
      quoted: "https://x.com/makefunai/status/2137903343867416588",
      quote: "https://x.com/TooSapphire/status/2138035223505883507",
      liked: true,
    },
    {
      quoted: "https://x.com/makefunai/status/2137839125608964360",
      quote: "https://x.com/TooSapphire/status/2138035360018190558",
      liked: true,
    },
    {
      quoted: "https://x.com/makefunai/status/2137838597021593936",
      quote: "https://x.com/TooSapphire/status/2138035482466644016",
      liked: true,
    },
  ],
} as const;

export default entry;

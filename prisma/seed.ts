import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.notification.deleteMany();
  await prisma.bet.deleteMany();
  await prisma.marketOption.deleteMany();
  await prisma.market.deleteMany();
  await prisma.like.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // Create users
  const admin = await prisma.user.create({
    data: {
      name: "Joseph",
      email: "joseph@example.com",
      role: "admin",
      points: 5000,
      image: null,
    },
  });

  const alice = await prisma.user.create({
    data: {
      name: "Alice",
      email: "alice@example.com",
      role: "user",
      points: 1200,
    },
  });

  const bob = await prisma.user.create({
    data: {
      name: "Bob",
      email: "bob@example.com",
      role: "user",
      points: 800,
    },
  });

  const charlie = await prisma.user.create({
    data: {
      name: "Charlie",
      email: "charlie@example.com",
      role: "user",
      points: 1500,
    },
  });

  const diana = await prisma.user.create({
    data: {
      name: "Diana",
      email: "diana@example.com",
      role: "user",
      points: 950,
    },
  });

  // Create posts (jokes)
  const jokes = [
    {
      content:
        "I told my wife she was drawing her eyebrows too high. She looked surprised.",
      tags: "oneliners",
    },
    {
      content:
        "Why do programmers prefer dark mode? Because light attracts bugs.",
      tags: "oneliners,tech",
    },
    {
      content:
        "I asked my dog what's two minus two. He said nothing.",
      tags: "oneliners",
    },
    {
      content:
        "My therapist told me to write letters to the people I hate and then burn them. Did that, but now I don't know what to do with the letters.",
      tags: "darkhumor",
    },
    {
      content:
        "So I went to this restaurant last night and the waiter asked if I had any reservations. I said, \"Yeah, I'm not sure about the place, but let's give it a shot.\"",
      tags: "observational,storytime",
    },
    {
      content:
        "A guy walks into a bar and asks for 1.4 root beers. The bartender says, \"I'll have to charge you extra.\" The guy says, \"In that case, just put it on my tab.\"",
      tags: "oneliners",
    },
    {
      content:
        "I used to think I was indecisive. But now I'm not so sure.",
      tags: "oneliners",
    },
    {
      content:
        "The problem with kleptomaniacs is that they always take things literally.",
      tags: "oneliners,darkhumor",
    },
    {
      content:
        "Every morning I tell myself: today I'm going to be productive. And every evening I tell myself: tomorrow I'm going to be productive. The consistency is honestly inspiring.",
      tags: "observational,storytime",
    },
    {
      content:
        "My friend asked me to help him round up his 37 sheep. I said \"40.\"",
      tags: "oneliners",
    },
    {
      content:
        "If you ever feel like your job is pointless, remember: there's someone out there whose job it is to install turn signals on BMWs.",
      tags: "observational,darkhumor",
    },
    {
      content: "Just saw a flight attendant slip and fall. Guess the whole \"in the event of a water landing\" training didn't cover wet floors.",
      tags: "observational",
    },
  ];

  const createdPosts = [];
  for (let i = 0; i < jokes.length; i++) {
    const post = await prisma.post.create({
      data: {
        content: jokes[i].content,
        tags: jokes[i].tags,
        authorId: admin.id,
        published: true,
        createdAt: new Date(Date.now() - (jokes.length - i) * 3600000),
      },
    });
    createdPosts.push(post);
  }

  // Add some likes
  const likers = [alice, bob, charlie, diana];
  for (const post of createdPosts) {
    const numLikes = Math.floor(Math.random() * likers.length) + 1;
    for (let i = 0; i < numLikes; i++) {
      await prisma.like.create({
        data: {
          postId: post.id,
          userId: likers[i].id,
        },
      });
    }
  }

  // Add some comments
  await prisma.comment.create({
    data: {
      content: "This one got me 😂",
      postId: createdPosts[0].id,
      authorId: alice.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "As a programmer, I feel personally attacked",
      postId: createdPosts[1].id,
      authorId: bob.id,
    },
  });

  const comment3 = await prisma.comment.create({
    data: {
      content: "I'm using this one at dinner tonight",
      postId: createdPosts[3].id,
      authorId: charlie.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "Please report back on how it goes",
      postId: createdPosts[3].id,
      authorId: admin.id,
      parentId: comment3.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: "The dad joke energy is immaculate",
      postId: createdPosts[9].id,
      authorId: diana.id,
    },
  });

  // Create prediction markets
  const market1 = await prisma.market.create({
    data: {
      question: "How many messages will I send in the group chat today?",
      description: "Counting from midnight to midnight EST. Screenshots or it didn't happen.",
      status: "open",
      closesAt: new Date(Date.now() + 86400000 * 2),
    },
  });

  const m1opt1 = await prisma.marketOption.create({
    data: { label: "Under 20", marketId: market1.id },
  });
  const m1opt2 = await prisma.marketOption.create({
    data: { label: "20-50", marketId: market1.id },
  });
  const m1opt3 = await prisma.marketOption.create({
    data: { label: "50-100", marketId: market1.id },
  });
  await prisma.marketOption.create({
    data: { label: "Over 100 (unhinged)", marketId: market1.id },
  });

  // Place bets on market 1
  await prisma.bet.create({
    data: { amount: 50, userId: alice.id, marketId: market1.id, optionId: m1opt2.id },
  });
  await prisma.bet.create({
    data: { amount: 100, userId: bob.id, marketId: market1.id, optionId: m1opt3.id },
  });
  await prisma.bet.create({
    data: { amount: 75, userId: charlie.id, marketId: market1.id, optionId: m1opt2.id },
  });

  const market2 = await prisma.market.create({
    data: {
      question: "Will Joseph actually go to the gym this week?",
      description: "At least one proper workout. Walking to the fridge doesn't count.",
      status: "open",
      closesAt: new Date(Date.now() + 86400000 * 5),
    },
  });

  const m2opt1 = await prisma.marketOption.create({
    data: { label: "Yes, king behavior 💪", marketId: market2.id },
  });
  const m2opt2 = await prisma.marketOption.create({
    data: { label: "No chance", marketId: market2.id },
  });

  await prisma.bet.create({
    data: { amount: 200, userId: alice.id, marketId: market2.id, optionId: m2opt2.id },
  });
  await prisma.bet.create({
    data: { amount: 50, userId: bob.id, marketId: market2.id, optionId: m2opt1.id },
  });
  await prisma.bet.create({
    data: { amount: 150, userId: diana.id, marketId: market2.id, optionId: m2opt2.id },
  });
  await prisma.bet.create({
    data: { amount: 100, userId: charlie.id, marketId: market2.id, optionId: m2opt1.id },
  });

  // Create a resolved market
  const market3 = await prisma.market.create({
    data: {
      question: "What color will Joseph dye his hair?",
      description: "He said he'd do it. Let's see.",
      status: "resolved",
      closesAt: new Date(Date.now() - 86400000 * 3),
      resolvedAt: new Date(Date.now() - 86400000),
    },
  });

  await prisma.marketOption.create({
    data: { label: "Blonde", marketId: market3.id },
  });
  const m3opt2 = await prisma.marketOption.create({
    data: { label: "He chickened out", marketId: market3.id },
  });

  await prisma.market.update({
    where: { id: market3.id },
    data: { winnerId: m3opt2.id },
  });

  await prisma.bet.create({
    data: { amount: 100, userId: alice.id, marketId: market3.id, optionId: m3opt2.id, payout: 150 },
  });
  await prisma.bet.create({
    data: { amount: 80, userId: bob.id, marketId: market3.id, optionId: m3opt2.id, payout: 120 },
  });

  // Create a closed (awaiting resolution) market
  const market4 = await prisma.market.create({
    data: {
      question: "Who's going to be last to RSVP for the weekend trip?",
      description: "You know who you are.",
      status: "closed",
      closesAt: new Date(Date.now() - 3600000),
    },
  });

  const m4opt1 = await prisma.marketOption.create({
    data: { label: "Bob (as usual)", marketId: market4.id },
  });
  const m4opt2 = await prisma.marketOption.create({
    data: { label: "Charlie", marketId: market4.id },
  });
  const m4opt3 = await prisma.marketOption.create({
    data: { label: "Diana", marketId: market4.id },
  });

  await prisma.bet.create({
    data: { amount: 75, userId: alice.id, marketId: market4.id, optionId: m4opt1.id },
  });
  await prisma.bet.create({
    data: { amount: 50, userId: charlie.id, marketId: market4.id, optionId: m4opt2.id },
  });
  await prisma.bet.create({
    data: { amount: 60, userId: diana.id, marketId: market4.id, optionId: m4opt3.id },
  });

  // Create some notifications
  await prisma.notification.create({
    data: {
      userId: alice.id,
      type: "market_open",
      message: "New prediction: How many messages will I send in the group chat today?",
      link: "/predictions",
    },
  });

  await prisma.notification.create({
    data: {
      userId: bob.id,
      type: "market_resolved",
      message: "The hair dye market has been resolved! You won 120 points!",
      link: "/predictions",
    },
  });

  console.log("Seed completed successfully!");
  console.log(`Created ${jokes.length} posts, 4 markets, and sample data.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

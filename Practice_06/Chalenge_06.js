function challenge6(votes) {
  
  if (votes.length === 0) {
    return "There is not vote yet";
  }

  let voteCounts = { A: 0, B: 0, C: 0 };
  for (let vote of votes) {
    if (voteCounts.hasOwnProperty(vote)) {
      voteCounts[vote]++;
    }
  }

  let maxVotes = Math.max(voteCounts.A, voteCounts.B, voteCounts.C);

  let winners = [];
  for (let candidate in voteCounts) {
    if (voteCounts[candidate] === maxVotes) {
      winners.push(candidate);
    }
  }

  if (winners.length === 1) {
    return `${winners} is the winner`;
  } else {
    return `${winners.join(" and ")} are both winners`;
  }
}

console.log(challenge6(["A", "B", "A", "C", "A"]));
console.log(challenge6(["A", "B", "B", "C", "A"]));
console.log(challenge6([])); 
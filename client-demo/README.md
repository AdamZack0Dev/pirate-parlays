# Pirate Parlays — grouping proof of concept

This isolated GitHub Pages path does not replace the Lovable app or the existing repository homepage. This investor demo uses mock, browser-only sign-in. No database, real accounts, live sportsbook feed, wagers, deposits, withdrawals or payments. The mock admin interface is not a security boundary. Sample entries and chat are local to the browser.\n\n- Player: \`user1\` / \`1234U\`\n- Admin: \`Admin\` / \`1234A\`\n- Sign-up creates a temporary Player account for the current page lifecycle. Never enter a real password.

- **Grouping Games:** Pick an operator-created sample slate, $5/$10/$20 demo tier and one winner or total per game. The user reviews before explicitly submitting a locked demo slip.
- **My Groups:** Check sequential assignment, capacity, locked picks, current group size and demo chat.
- **Admin Group Operations:** Load 15 + 2 pre-labelled test players. The Player demo account is in Group #2. Trigger first kickoff to lock entries, use final result to close chat, or remove that persona’s chat access without touching their slip. Loading scenarios resets only this demo's state.
- Duplicate exact slips and a second entry from the same player are rejected within the current group. A new numbered group only starts after the previous one fills. Different slates and amounts have separate pools.
- The estimate uses illustrative payouts divided by 15, not live odds. Short-group example shares use actual membership after kickoff. Completed scenarios with no qualifying entry show no win. Multiple qualifying slips (possible after void legs or with different markets) and a one-person tail do not trigger an automatic payout or conversion.
- Product decisions outside this proof of concept: live odds partner, production wagering and payments, partner fees, exactly how to handle exceptional multiple winners and single entries, detailed postponed-game timing, and future rank/point redemption rules. Manual chat removal demonstrates the confirmed outcome without inventing an automatic moderation policy.

Run `node --test client-demo/engine.test.cjs` from the repository root.

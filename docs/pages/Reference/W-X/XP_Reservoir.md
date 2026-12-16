---
title: XP Reservoir
description: 'How the XP Reservoir and XP Shield let you recover or protect experience lost to death.'
aliases: [Reservoir, XP Surplus, XP Shield]
tags:
  - Help files
---
# XP Reservoir

The XP Reservoir system rewards group play in two ways: it builds an **XP Shield** to protect you against future death penalties, and it tracks lost experience in your **XP Reservoir** so you can recover it faster by grouping with other players. See the in-game `HELP RESERVOIR`.

## How it works: Shield vs. Reservoir

Your status sits on a single scale centered at 0 (Neutral):

- **Above 0: XP Shield (Protection).** When you have no lost XP to recover, grouping charges an XP Shield up to the equivalent of one full level of experience. If you die, your XP Shield drains first to absorb the penalty before your actual character XP is touched.
- **Below 0: XP Reservoir (Recovery).** If you die without enough XP Shield to cover the loss, your character loses XP (and levels) as normal, and the unabsorbed loss is stored in your XP Reservoir. Grouping refills your Reservoir back toward 0, returning your lost XP, before charging your XP Shield again.

## Grouping rules

- **Group scaling:** The larger your group, the faster you refill your Reservoir or charge your Shield, scaling up to a maximum of 4 players total.
- **Players only:** Solo play and grouping exclusively with NPCs or charmies do not build your Shield or refill your Reservoir.

## Example walkthrough

Suppose you need 1,000,000 XP for your next level and start at 0 (Neutral):

1. **Charging your Shield:** You group with other players and earn 600,000 XP. You gain 600,000 XP toward your next level and charge your XP Shield to 600,000.
2. **Dying with a partial Shield:** You die to a mob, incurring a 1,000,000 XP penalty. Your XP Shield absorbs 600,000 XP and drops to 0. The remaining 400,000 XP is deducted from your character and logged in your XP Reservoir for recovery.
3. **Recovering from your Reservoir:** You group up again. Until you earn back that 400,000 XP, your group gains refill your XP Reservoir back to 0. Once it reaches 0, further group play begins charging your XP Shield again.

## How different deaths affect your XP

- **Mob deaths:** Your XP Shield absorbs the penalty first. Any remaining XP loss drops your character XP and is added to your XP Reservoir for future group recovery.
- **Player-killing (PK) deaths:** Your XP Shield is consumed first to absorb the loss. However, any XP transferred to your opponent is permanently lost and is not added to your XP Reservoir.
- **Troll [sundeath](./Sundeath.md) and Istari quest failure:** Your XP Shield is completely cleared (it cannot protect against sundeath), and the severe XP penalty is added directly to your XP Reservoir.

## Trophy and reborn

Recovering XP through your Reservoir does not reset your trophy. You can keep your existing trophy and earn back lost XP through group play.

Trolls and Istari can still choose to [reborn](./Reborn.md) for a fresh start, which resets both your trophy and your XP Reservoir / Shield back to 0.

## Quick reference

| Event | XP Shield effect | XP Reservoir effect |
|---|---|---|
| Mob death | Absorbs loss first | Unabsorbed loss added to Reservoir |
| PK death | Absorbs loss first | XP transferred to killer is permanently lost |
| Troll sundeath | Cleared completely | Severe XP loss added to Reservoir |
| Istari quest failure | Cleared completely | Severe XP loss added to Reservoir |
| Reborn | Reset to 0 | Reset to 0 |

See also: [Death](./Death.md), [Reborn](./Reborn.md), [Experience](./Experience.md)

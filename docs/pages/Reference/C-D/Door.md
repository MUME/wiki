---
title: Door
description: 'You can open, close, lock, or unlock (if you have an'
tags:
  - Help files
---
You can **open**, **close**, **lock**, or **unlock** (if you have an
appropriate [key](./Key.md)) a **door** or a
[container](./Container.md).

You can open, close, lock, or unlock the door [exits](./Exit.md)
of the [room](./Mechanics.md#room) by the exact name of the exit (e.g. \>
open gate), or by giving the [direction](./Mechanics.md#direction) of the
exit (e.g. \> open exit s). Secret exits have to be addressed by their
exact name. Non-hidden exits can be addressed as simply 'exit'.

```
'> open stone' or '> open stone south' [or just 'open stone s']
'> open chest' or '> open 2.chest'
```

(if there's more than one to choose from)

Note that latched doors can be locked and unlocked without a key.

## Breaking doors

Most closed doors can be broken with `bash`, `kick` or `hit`, or with spells such as burning hands, fireball, lightning bolt, call lightning, or [break door](./Break_Door.md).

- Each door has a material and hit points. Attacks wear these down until the door breaks.
- Some attacks suit certain materials. Fire burns wood, and axes and hammers work well on solid doors.
- Damaged doors slowly repair themselves. Broken doors stay broken for a while.
- `examine` or `consider` shows how damaged a door is.
- Only a few characters can attack a door at once.

Examples: `kick gate` and `cast 'fireball' door south`.

See also: [Pick](./Pick.md), [Knock](./Mechanics.md#knock),
[Keyring](./Keyring.md), Lockpicks,
[Call](./Call.md)

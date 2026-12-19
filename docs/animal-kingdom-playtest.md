# Animal Kingdom acceptance playtest
Status: manual execution pending. Use a disposable profile, not an existing player save.
Start the game in the browser using the repository's development command and enter Animal Kingdom through the existing story route.

| NPC | Object | Correct answer |
| --- | --- | --- |
| Mina | Picnic Basket | Make room and invite them |
| Bruno | Trail Sign | Mark a safe detour |
| Pipo | Acorn Cache | Only the unclaimed acorns |
| Nora | Moonstone | Remember our friends in both worlds |
| Milo | Invitation Bundle | Find the missing guest before the party |

For each row:
1. Before speaking to the NPC, verify collection is disabled.
2. Start the quest, check the journal, locate the sprite and collect it.
3. Verify notification, sound (if enabled), disappearance of sprite and label, and no proximity interaction.
4. Reload and verify the collected state remains.
5. Return to the NPC, choose the incorrect answer first, then the correct answer. Verify exactly 50 BC awarded once, including after repeated dialogue and reload.
6. Check the journal marks the quest complete.

Ending checks (use separate disposable adventures):
- Before any friendship, verify all three endings are locked.
- Nora friendship unlocks A Human Again; verify human form and town after selecting it.
- Mina friendship unlocks My Little Animal Life; verify cat form and animal world.
- All five friendships unlock King of the Animals; verify the completion notification, 250 BC total quest rewards, and ending album entry.
- Restart adventure using the confirmation dialog; verify unlocked endings are preserved.
- Repeat collection on mobile viewport and with keyboard; check labels, sprite scale, collisions and sound volume settings.
Record browser, viewport, commit, actual results and screenshots. Do not mark passed without executing each case.

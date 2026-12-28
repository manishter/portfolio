---
title: Windows Update Switch
order: 4
featured: true
status: Live
seoTitle: "Turn Off Windows 10 Updates: Free Script | Manish Ter"
since: Dec 2026
kind: Windows tool
os: Windows 10
mock: none
cover: /assets/uploads/windows-update-switch.jpg
screenshot: /assets/uploads/windows-update-switch-screenshot.jpg
summary: A one-file menu that turns Windows 10 updates off, frees the space they use, and turns them back on when you want.
description: 'Free one-file script to turn off Windows 10 updates, get back the space they use and turn them on again from a simple menu. Nothing to install.'
flow:
- Download one file
- Double-click
- Press 1 or 2
problem: On an older PC or a small drive, Windows 10 updates can slow everything down and fill the disk. Settings only pauses them for up to 35 days at a time, and turning the update service off by hand often doesn't last, because Windows has a second service that repairs it.
built: A script with a small menu, in a single file. Press 1 and it turns off Windows Update and the services that would start it again, then deletes leftover update downloads and releases the storage Windows keeps aside for updates. Press 2 and your old settings go back. It uses the Batch and PowerShell already in Windows, so there is nothing to install.
result_headline: Live
result_note: free, open source
result_text: Published on GitHub under the MIT licence, so anyone can download it, read the code and change it. It is an independent project, not affiliated with Microsoft.
calls:
- title: Undo comes first.
  text: It saves the old settings before it changes anything, so one key puts them back.
- title: Check, don't assume.
  text: It reads the settings back at the end and says DONE or NOT FINISHED, instead of hoping it worked.
- title: Keep the antivirus updating.
  text: Microsoft Defender normally gets virus updates through Windows Update, so the script points it straight at Microsoft instead.
- title: Nothing left running.
  text: It makes the change and closes. There is no background app using memory on a slow PC.
stack:
- Batch
- PowerShell
- Windows Task Scheduler
link: ''
github: https://github.com/manishter/windows-update-switch
link_label: Get it on GitHub
proof: []
---

## Off, and back on

The menu shows whether updates are on or off, and how much free space you have before and after.

![Windows Update Switch after pressing 1, with updates off and space freed, and after pressing 2, with updates back on](/assets/uploads/windows-update-switch-on-off.jpg)

## How to turn off Windows 10 updates

1. Download `Windows-Update-Switch.bat` from [the GitHub page](https://github.com/manishter/windows-update-switch).
2. Double-click it and click **Yes** when Windows asks for permission.
3. Press **1** to turn updates off, then **3** to restart.

To turn updates back on, open the same file, press **2**, then restart.

With updates off, your PC stops getting security fixes, so turn them on every month or two to catch up. The screenshots show the script's real output from a test setup, and the space you get back depends on your PC.

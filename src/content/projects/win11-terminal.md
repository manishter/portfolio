---
title: Win11 Terminal
order: 3
featured: true
status: Live
seoTitle: "Windows 11 Style Terminal for Windows 10 | Manish Ter"
since: Dec 2026
kind: Desktop app
os: Windows 10, Windows 11
mock: none
cover: /assets/uploads/win11-terminal.jpg
screenshot: /assets/uploads/win11-terminal-screenshot.jpg
summary: A Windows 11 style terminal for Windows 10, in one Python file. Tabs, hacker themes and the real Command Prompt, PowerShell and WSL.
description: 'Free Windows 11 style terminal for Windows 10, written in Python. Tabs, five hacker themes and a Kali-style prompt, running the real cmd, PowerShell and WSL.'
flow:
- Download one file
- Double-click
- Open a tab
problem: On Windows 10, Command Prompt and PowerShell still open in the old console window. It has no tabs, and it looks dated next to Windows 11.
built: A terminal app in a single Python file, using only the standard library. It runs the real Command Prompt, PowerShell, Git Bash, WSL and Python in tabs, through ConPTY, the console system built into Windows. Five hacker themes recolour the whole window, and Command Prompt gets a Kali-style prompt. It also has search, a settings window, adjustable opacity and full screen.
result_headline: Live
result_note: free, open source
result_text: Published on GitHub under the MIT licence, so anyone can download it, read the code and change it. It is an independent project, not affiliated with Microsoft.
calls:
- title: The real shell, not a copy.
  text: Each tab runs the actual cmd.exe or PowerShell, so tab completion, history, colours and tools like ssh work as they normally do.
- title: Nothing to install but Python.
  text: It uses only what comes with Python, so there are no packages to install or keep up to date.
- title: Themes that cover the whole window.
  text: Tabs, menus and settings change colour with the text, not just the area you type in.
- title: Shortcuts people already know.
  text: They match Windows Terminal, so there is nothing new to learn.
stack:
- Python
- tkinter
- ctypes
- Windows ConPTY
link: ''
github: https://github.com/manishter/win11-terminal
link_label: Get it on GitHub
proof: []
---

## Themes

Hacker Green is the default. Matrix, Amber CRT, Cyber Blue and Red Team are one click away in Settings, along with classic Windows colours such as Campbell.

![Win11 Terminal in four hacker themes: Matrix, Amber CRT, Cyber Blue and Red Team](/assets/uploads/win11-terminal-themes.jpg)

## How to run it on Windows 10

1. Install Python 3.8 or newer from [python.org](https://www.python.org/downloads/).
2. Download `win11_terminal.pyw` from [the GitHub page](https://github.com/manishter/win11-terminal).
3. Double-click the file.

It needs Windows 10 version 1809 or newer, or Windows 11. The screenshots here were taken with the app running on Linux, so the tabs show Bash and Python. On Windows it opens Command Prompt.

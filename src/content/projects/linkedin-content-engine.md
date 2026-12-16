---
title: LinkedIn content engine
draft: true
order: 1
featured: true
status: Live
since: Nov 2026
kind: Marketing automation
mock: telegram
cover: ''
summary: 'Two LinkedIn posts a week, written from my real work: 627 impressions across 8 posts since launch. Each draft lands in Telegram at 2pm to approve, rewrite or skip.'
description: How I built an n8n workflow that drafts LinkedIn posts from my real work, sends each draft to Telegram for approval and posts twice a week.
flow:
- Telegram
- AI draft
- Approve
- LinkedIn
problem: I wanted my LinkedIn to show my marketing work every week, without writing every post by hand and without sounding like generic AI tips.
built: An n8n workflow on my own cloud server. Twice a week it picks a fresh topic, checked against a log so nothing repeats, and Claude Haiku writes a first-person draft from my real work. The draft reaches Telegram at 2pm with Post now, Rewrite and Skip; at 4pm it posts to LinkedIn unless I've skipped it. Ideas I send by text or voice note come back as drafts that only post when I tap.
result_headline: '627'
result_note: as of 15 Dec 2026
result_text: impressions across 8 LinkedIn posts since launch on 23 November 2026, best post 201. It runs every Wednesday and Thursday.
calls:
- title: Twice a week, not daily.
  text: 'I started with a weekday plan and cut it back: fewer, better posts.'
- title: Real work over generic tips.
  text: Drafts are written from my own CV facts.
- title: Tested before trusting.
  text: I compared drafts and switched the writing model from Groq to Claude Haiku.
- title: A human in the loop.
  text: 'The bot only answers me, and comments stay manual: it suggests options, I post them.'
stack:
- n8n
- Telegram bot
- Claude Haiku
- Whisper
- LinkedIn API
- Oracle Cloud
link: https://www.linkedin.com/in/manishter/recent-activity/all/
link_label: See the posts on LinkedIn
proof: []
---

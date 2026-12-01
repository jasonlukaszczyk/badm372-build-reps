# Rep Note — Inbox Triage Board

I built a small local browser tool that sorts email overload into "Do today," "Reply later," and "Reference only," and saves those choices in the browser. Codex (OpenAI) planned the interface and wrote the HTML/JavaScript, including the privacy warning and the plain error messages. Claude Code reviewed the code and ran the README's verification steps in a simulated browser (`tests/verify.js`). All three passed: items persist after a reload, removing one leaves the others, and a blank subject shows an error without losing the summary. Next I would test it with a week of real, non-sensitive email labels and decide whether search or a due-date field would make it more useful.

## Pain Detective

- **How often does this happen?** Daily. Important messages get buried under newsletters, notifications, and class or team announcements.
- **How painful is it?** Moderate. It costs time and adds stress when I have to catch up on something I should have seen earlier.
- **Do I experience it myself?** Yes. That is why I chose this problem.
- **Who else has it?** Most students and office workers who use one inbox for classes, work, and personal accounts.
- **What do people do about it today?** I usually search for a message later when I need it. Others star or flag messages, leave them unread, or use filters and folders.
- **Would anyone pay to make it go away?** Some people do: paid email tools such as SaneBox and Superhuman sell triage and prioritization. A free, private, local tool like this is enough for my own use.

---
title: "Introduction to Unix"
permalink: /docs/Linux_tutorial/
author_profile: false
classes: docs-page
sidebar:
  nav: Linux_tutorial
excerpt: "A concise introduction to Unix systems, shells, terminals, and secure login practices."
toc: true
toc_sticky: true
---

Unix is a family of operating systems built for reliable, multiuser computing. Linux and macOS are Unix-like systems: they share many tools and ideas with Unix, even though their technical histories differ.

This guide introduces the parts of a Unix-like system, how people interact with it, and the basics of starting and ending a login session.

## Unix at a glance

A Unix-like system brings together three pieces:

- **Kernel:** manages hardware and provides core services to programs.
- **Shell and utilities:** let users run commands and combine tools to do work.
- **Configuration:** stores settings used by the system and its services.

These pieces work together. When you run a command, the shell interprets it, a utility performs the requested task, and the kernel provides access to resources such as files, memory, and devices.

## How a Unix system works

### The kernel

The kernel is the core of the operating system. It schedules processes, manages memory, and coordinates access to storage and devices. Applications request these services through system calls rather than controlling hardware directly.

### The shell and utilities

A **shell** is a command interpreter. It reads commands, starts programs, and connects their input and output. Common shells include Bash and Zsh.

Utilities are programs that do focused jobs. For example, `cp` copies files, `ls` lists directory contents, and `grep` searches text. Shell features such as pipes let you combine utilities into a larger workflow.

### Configuration

Configuration files are read by the services and utilities they control. For example, `/etc/fstab` describes filesystems to mount, while logging services use their own settings to decide how events are recorded. File locations and formats vary across Unix and Linux systems.

## Working at a terminal

A **terminal** provides a text interface to a shell. It can be a terminal app on your computer or a session connected to another machine. A **console** is the system's local or administrative terminal, depending on the platform.

Older systems used dedicated “dumb” terminals and graphical smart terminals. Today, terminal emulators provide these interfaces in software, often in a desktop environment or over a network.

### Network access

Remote access and file transfer use different protocols. Prefer encrypted protocols when connecting across a network:

<div class="docs-table-scroll" role="region" aria-label="Network protocol comparison" tabindex="0">
<table>
  <thead>
    <tr><th scope="col">Task</th><th scope="col">Use</th><th scope="col">Note</th></tr>
  </thead>
  <tbody>
    <tr><td>Remote shell</td><td>SSH</td><td>Encrypts the session between your device and the server.</td></tr>
    <tr><td>File transfer</td><td>SFTP or SCP</td><td>Transfers files over SSH.</td></tr>
    <tr><td>Web access</td><td>HTTPS</td><td>Protects HTTP traffic with TLS encryption.</td></tr>
  </tbody>
</table>
</div>

FTP and Telnet are legacy protocols. Standard FTP and Telnet do not encrypt credentials or session data, so avoid them on untrusted networks. HTTPS protects data in transit, but it does not guarantee that a site or its content is trustworthy.

## Accounts and sessions

Multiuser systems use accounts to identify users and control access to resources. Your system administrator or institution assigns your account name and determines which services you can use.

### Logging in

At a text login prompt, enter your account name and then your password. Password characters usually do not appear as you type; this is expected. Graphical desktops and remote SSH clients provide their own login prompts.

### Account security

Follow your institution's current authentication policy. Use a long, unique password or passphrase for each account, store it in an approved password manager, and enable multifactor authentication when available. Do not reuse or share passwords. Requirements vary by system; older advice such as a six-character minimum is not a safe general standard.

If your system permits password changes from the shell, the `passwd` utility can update your password. Your administrator may instead require a web portal or another identity service.

### Logging out

When finished with a shell session, run `exit` or use the terminal's logout control. On a shared computer, also lock or sign out of the desktop session. Closing a terminal window may not stop every remote process, so check the instructions for the system you use.
